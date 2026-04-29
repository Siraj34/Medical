import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { connectToDatabase } from "@/lib/mongodb";
import Appointment from "@/models/Appointment";
import { Calendar, Clock, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin?callbackUrl=/dashboard");
  }

  await connectToDatabase();

  const appointments = await Appointment.find({ patientId: session.user.id })
    .populate("doctorId", "name")
    .sort({ date: -1 })
    .limit(10);

  const stats = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "pending").length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    completed: appointments.filter((a) => a.status === "completed").length,
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800",
    completed: "bg-blue-100 text-blue-800",
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0f172a] mb-2">
            Welcome, {session.user?.name?.split(" ")[0]}
          </h1>
          <p className="text-gray-600">Manage your appointments and health records</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Total", value: stats.total, icon: Calendar, color: "text-[#0ea5e9]", bg: "bg-blue-50" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50" },
            { label: "Confirmed", value: stats.confirmed, icon: CheckCircle, color: "text-green-600", bg: "bg-green-50" },
            { label: "Completed", value: stats.completed, icon: CheckCircle, color: "text-blue-600", bg: "bg-blue-50" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
              <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center mb-4`}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label} Appointments</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Appointments</h2>
            <Link href="/appointments" className="text-[#0ea5e9] hover:underline text-sm">
              Book New →
            </Link>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Calendar className="mx-auto mb-4" size={48} />
              <p>No appointments yet</p>
              <Link href="/appointments" className="btn-primary inline-block mt-4">
                Book Your First Appointment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#0ea5e9]/10 rounded-lg flex items-center justify-center">
                      <Calendar className="text-[#0ea5e9]" size={20} />
                    </div>
                    <div>
                      <div className="font-medium">
                        {new Date(appointment.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      <div className="text-sm text-gray-600">{appointment.time}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-sm">
                      {appointment.doctorId?.name || "Unknown Doctor"}
                    </div>
                    <div className="text-xs text-gray-600">{appointment.reason}</div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-1 ${
                        statusColors[appointment.status]
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

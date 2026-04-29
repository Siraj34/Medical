import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "../api/auth/[...nextauth]/route";
import AppointmentForm from "@/components/AppointmentForm";

export default async function AppointmentsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/signin?callbackUrl=/appointments");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#0f172a] mb-2">
            Book an Appointment
          </h1>
          <p className="text-gray-600">
            Schedule your visit with our expert doctors
          </p>
        </div>
        <AppointmentForm />
      </div>
    </div>
  );
}

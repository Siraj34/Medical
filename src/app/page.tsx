import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctors from "@/components/Doctors";
import Footer from "@/components/Footer";
import { ArrowRight, Shield, Clock, Users } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      
      <Services />

      <Doctors />

      <section className="section bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-[#0ea5e9]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="text-[#0ea5e9]" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Trusted Care</h3>
              <p className="text-gray-400">
                Board-certified doctors with years of experience
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#10b981]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="text-[#10b981]" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-gray-400">
                Round-the-clock medical assistance when you need it
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="text-purple-400" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Patient First</h3>
              <p className="text-gray-400">
                Personalized treatment plans for every patient
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[#0ea5e9] text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Prioritize Your Health?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book an appointment today and take the first step towards better health.
          </p>
          <Link href="/appointments" className="btn-primary bg-white text-[#0ea5e9] hover:bg-gray-100 inline-flex items-center gap-2">
            Book Appointment Now
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

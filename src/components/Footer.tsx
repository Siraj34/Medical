import Link from "next/link";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0ea5e9] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="font-outfit font-bold text-xl text-white">
                MediCare
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Your trusted healthcare partner providing premium medical services 
              with care and compassion.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-[#0ea5e9] transition">Home</Link></li>
              <li><Link href="/#services" className="hover:text-[#0ea5e9] transition">Services</Link></li>
              <li><Link href="/#doctors" className="hover:text-[#0ea5e9] transition">Doctors</Link></li>
              <li><Link href="/appointments" className="hover:text-[#0ea5e9] transition">Appointments</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[#0ea5e9] transition">General Checkup</a></li>
              <li><a href="#" className="hover:text-[#0ea5e9] transition">Cardiology</a></li>
              <li><a href="#" className="hover:text-[#0ea5e9] transition">Dermatology</a></li>
              <li><a href="#" className="hover:text-[#0ea5e9] transition">Neurology</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>care@medicare.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>123 Health St, Medical City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart size={14} className="text-red-500" /> by MediCare Team
            <span className="mx-2">|</span>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

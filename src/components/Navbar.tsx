"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { Menu, X, User, LogOut, Calendar } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/10  backdrop-blur-md border-b border-gray-100">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0ea5e9] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="font-outfit font-bold text-xl text-[#0f172a]">
              MediCare
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-[#0ea5e9] transition">
              Home
            </Link>
            <Link href="/#services" className="text-gray-600 hover:text-[#0ea5e9] transition">
              Services
            </Link>
            <Link href="/#doctors" className="text-gray-600 hover:text-[#0ea5e9] transition">
              Doctors
            </Link>
            <Link href="/appointments" className="text-gray-600 hover:text-[#0ea5e9] transition">
              Appointments
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-gray-600 hover:text-[#0ea5e9]"
                >
                  <User size={18} />
                  {session.user?.name?.split(" ")[0]}
                </Link>
                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="btn-primary"
              >
                Sign In
              </button>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-gray-600 hover:text-[#0ea5e9]">
                Home
              </Link>
              <Link href="/#services" className="text-gray-600 hover:text-[#0ea5e9]">
                Services
              </Link>
              <Link href="/#doctors" className="text-gray-600 hover:text-[#0ea5e9]">
                Doctors
              </Link>
              <Link href="/appointments" className="text-gray-600 hover:text-[#0ea5e9]">
                Appointments
              </Link>
              {session ? (
                <>
                  <Link href="/dashboard" className="text-gray-600 hover:text-[#0ea5e9]">
                    Dashboard
                  </Link>
                  <button onClick={() => signOut()} className="text-left text-red-500">
                    Sign Out
                  </button>
                </>
              ) : (
                <button onClick={() => signIn("google")} className="btn-primary w-fit">
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

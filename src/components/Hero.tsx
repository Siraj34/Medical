"use client";

import Link from "next/link";
import { ArrowRight, Heart, Stethoscope, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0ea5e9]">
      <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
      
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Heart className="text-[#10b981]" size={16} />
              <span className="text-sm">Your Health, Our Priority</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              We Care About
              <br />
              <span className="text-[#38bdf8]">Your Health</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Experience premium healthcare with our team of expert doctors. 
              Book appointments instantly and get the care you deserve.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/appointments" className="btn-primary bg-white text-[#0f172a] hover:bg-gray-100">
                Book Appointment
                <ArrowRight size={18} />
              </Link>
              <Link href="/#services" className="btn-secondary border-white text-white hover:bg-white/10">
                Our Services
              </Link>
            </div>

            <div className="flex gap-8 mt-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#10b981]/20 rounded-xl flex items-center justify-center">
                  <Stethoscope className="text-[#10b981]" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm text-gray-400">Expert Doctors</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#0ea5e9]/20 rounded-xl flex items-center justify-center">
                  <Clock className="text-[#0ea5e9]" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-sm text-gray-400">Available</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#0ea5e9] to-[#10b981] flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                    <Stethoscope size={64} />
                  </div>
                  <p className="text-xl font-semibold">Professional</p>
                  <p className="text-lg opacity-80">Healthcare Team</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-[#10b981]/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-72 h-72 bg-[#0ea5e9]/20 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

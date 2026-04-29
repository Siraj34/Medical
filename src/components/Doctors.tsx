"use client";

import { motion } from "framer-motion";
import { Star, Clock, Calendar } from "lucide-react";

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    rating: 4.9,
    experience: "15+ years",
    image: "👩⚕️",
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    rating: 4.8,
    experience: "12+ years",
    image: "👨⚕️",
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    rating: 4.9,
    experience: "10+ years",
    image: "👩⚕️",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    rating: 4.7,
    experience: "18+ years",
    image: "👨⚕️",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="section">
      <div className="container">
        <h2 className="section-title">Meet Our Doctors</h2>
        <p className="section-subtitle">
          Experienced professionals dedicated to your health and well-being
        </p>

        <div className="grid md:grid-cols-4 gap-6">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group"
            >
              <div className="h-48 bg-gradient-to-br from-[#0ea5e9] to-[#10b981] flex items-center justify-center text-6xl">
                {doctor.image}
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-1">{doctor.name}</h3>
                <p className="text-[#0ea5e9] text-sm font-medium mb-3">
                  {doctor.specialty}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span>{doctor.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{doctor.experience}</span>
                  </div>
                </div>
                <button className="w-full mt-4 btn-primary text-sm py-2">
                  <Calendar size={16} />
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

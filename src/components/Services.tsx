"use client";

import { Heart, Stethoscope, Brain, Bone, Eye, Baby } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description: "Comprehensive heart care with advanced diagnostic and treatment options.",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    description: "Primary healthcare services for patients of all ages and conditions.",
    color: "text-[#0ea5e9]",
    bg: "bg-blue-50",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Expert care for disorders of the nervous system and brain health.",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Specialized treatment for bone, joint, and muscle conditions.",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description: "Complete eye care services from checkups to surgical procedures.",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Compassionate healthcare tailored for infants, children, and teens.",
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
];

export default function Services() {
  return (
    <section id="services" className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">Our Medical Services</h2>
        <p className="section-subtitle">
          We provide comprehensive healthcare services with cutting-edge technology
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition group"
            >
              <div className={`w-14 h-14 ${service.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                <service.icon className={service.color} size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

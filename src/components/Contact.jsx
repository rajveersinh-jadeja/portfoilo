"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-5xl font-bold mb-4">
            Let’s Work Together
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Want to build something powerful in AI, web development,
            startups, or future tech? Let’s connect.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10 hover:border-blue-500 transition">
            <Mail className="mx-auto text-blue-400 mb-4" size={35} />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-gray-400">rajveersinh@email.com</p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10 hover:border-blue-500 transition">
            <Phone className="mx-auto text-blue-400 mb-4" size={35} />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-gray-400">+91 9773274683</p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl border border-white/10 hover:border-blue-500 transition">
            <MapPin className="mx-auto text-blue-400 mb-4" size={35} />
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-400">Gujrat,India</p>
          </div>
        </div>

        {/* CTA Button */}
        <a href="mailto:your@email.com">
          <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg">
            Contact Me
          </Button>
        </a>
      </div>
    </section>
  );
}
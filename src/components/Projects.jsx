"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "ecommarce site",
    description:
      "a responsive ecoomarce website",
    image: "/project1.png",
    github: "#",
    live: "#",
    tech: ["Next.js", "React", "Framer Motion"],
  },
  {
    title: "Space Intelligence Platform",
    description:
      "Geospatial intelligence dashboard for satellite analytics and defense use cases.",
    image: "/project3.png",
    github: "#",
    live: "#",
    tech: ["GIS", "AI", "Data"],
  },
  {
    title: "GenAI SaaS Platform",
    description:
      "A SaaS platform integrating multiple LLM APIs for automation workflows.",
    image: "/project3.png",
    github: "#",
    live: "#",
    tech: ["OpenAI", "Next.js", "Automation"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-5xl font-bold mb-4">
            Featured Projects
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Products I’m building across AI, startups, and future tech.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-zinc-900 border-white/10 hover:border-blue-500 transition hover:scale-105 overflow-hidden">
                
                {/* Image */}
                <div className="relative h-52 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"/>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-5">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((item, i) => (
                      <Badge
                        key={i}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Link href={project.github}>
                      <Button variant="outline">
                        <FaGithub className="mr-2" />
                        Code
                      </Button>
                    </Link>

                    <Link href={project.live}>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </Button>
                    </Link>
                  </div>
                </CardContent>

              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
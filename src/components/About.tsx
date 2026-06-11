"use client";

import { motion } from "framer-motion";
import { Coffee, Award, Users } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Coffee,
      title: "Artisan Coffee",
      description:
        "Handcrafted coffee made from carefully selected premium beans.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description:
        "Fresh ingredients and exceptional standards in every serving.",
    },
    {
      icon: Users,
      title: "Warm Atmosphere",
      description:
        "A perfect place for meetings, conversations, and relaxation.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-yellow-500">
              About Urban Bites
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              More Than a Cafe,
              <br />
              It's an Experience.
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-white/70">
              At Urban Bites, every cup tells a story. From expertly brewed
              coffee to freshly baked delights, we create moments worth
              remembering in a warm and inviting atmosphere.
            </p>

            <div className="space-y-6">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="flex gap-4"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="mb-1 text-xl font-semibold">
                        {feature.title}
                      </h3>

                      <p className="text-white/60">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                alt="Cafe Interior"
                className="h-[600px] w-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-black/80 p-6 backdrop-blur-md">
              <h3 className="text-3xl font-bold">12+</h3>
              <p className="text-white/70">
                Years of Coffee Excellence
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
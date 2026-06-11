"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Coffee Enthusiast",
    review:
      "Urban Bites has completely changed my coffee experience. The atmosphere is relaxing, the coffee is exceptional, and the service is always outstanding.",
  },
  {
    name: "Michael Brown",
    role: "Food Blogger",
    review:
      "One of the most beautiful cafes I've visited. Every dish is crafted perfectly and the presentation is simply amazing.",
  },
  {
    name: "Emily Davis",
    role: "Regular Customer",
    review:
      "Whether it's a quick coffee break or a long meeting with friends, Urban Bites always feels like the perfect place to be.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-yellow-500">
            Testimonials
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            What Our Guests Say
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Real experiences from customers who enjoy our handcrafted
            coffee, delicious food, and welcoming atmosphere.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
            >
              {/* Stars */}
              <div className="mb-5 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mb-8 leading-relaxed text-white/70">
                "{item.review}"
              </p>

              {/* User */}
              <div className="border-t border-white/10 pt-5">
                <h3 className="text-lg font-semibold">
                  {item.name}
                </h3>

                <p className="text-sm text-white/50">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md md:grid-cols-3"
        >
          <div>
            <h3 className="text-4xl font-bold text-yellow-400">
              4.9★
            </h3>
            <p className="mt-2 text-white/60">
              Average Rating
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">
              10K+
            </h3>
            <p className="mt-2 text-white/60">
              Happy Customers
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-yellow-400">
              98%
            </h3>
            <p className="mt-2 text-white/60">
              Customer Satisfaction
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
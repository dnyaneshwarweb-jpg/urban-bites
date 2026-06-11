"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2000&auto=format&fit=crop')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/70">
              Premium Cafe Experience
            </p>

            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
              Crafted Coffee,
              <br />
              Fresh Moments.
            </h1>

            <p className="mb-8 max-w-xl text-lg text-white/80">
              Discover handcrafted coffee, delicious pastries, and a warm
              atmosphere designed for conversations, creativity, and comfort.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-105">
                Reserve a Table
              </button>

              <button className="flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-medium text-white backdrop-blur-sm transition hover:bg-white/10">
                View Menu
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/20 pt-8">
              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-sm text-white/70">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">50+</h3>
                <p className="text-sm text-white/70">
                  Signature Drinks
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">4.9★</h3>
                <p className="text-sm text-white/70">
                  Customer Rating
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
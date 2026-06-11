"use client";

import { motion } from "framer-motion";

export default function Reservation() {
  return (
    <section
      id="reservation"
      className="bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-yellow-500">
              Reserve Your Table
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Enjoy Coffee &
              <br />
              Great Conversations
            </h2>

            <p className="max-w-xl text-lg text-white/60">
              Book your table in advance and experience handcrafted
              coffee, delicious meals, and a cozy atmosphere designed
              for memorable moments.
            </p>

            <div className="mt-10 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="font-semibold">
                  Opening Hours
                </h3>
                <p className="text-white/60">
                  Mon - Sun : 8:00 AM - 11:00 PM
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="font-semibold">
                  Contact Number
                </h3>
                <p className="text-white/60">
                  +91 98765 43210
                </p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
          >
            <form className="space-y-5">
              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-yellow-500"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-yellow-500"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="date"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-yellow-500"
                />

                <input
                  type="time"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-yellow-500"
                />
              </div>

              <div>
                <select
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 outline-none transition focus:border-yellow-500"
                >
                  <option>Guests</option>
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-yellow-500 px-6 py-4 font-semibold text-black transition hover:scale-[1.02]"
              >
                Book A Table
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";

const galleryImages = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1200&auto=format&fit=crop",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-yellow-500">
            Gallery
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            A Taste Of Urban Bites
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Explore our cozy atmosphere, handcrafted beverages,
            delicious meals, and memorable experiences.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md"
        >
          <h3 className="mb-4 text-3xl font-bold">
            Every Corner Has A Story
          </h3>

          <p className="mx-auto max-w-3xl text-white/60">
            Designed for coffee lovers, food enthusiasts, remote workers,
            and memorable conversations. Urban Bites brings together
            premium taste and a welcoming atmosphere.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
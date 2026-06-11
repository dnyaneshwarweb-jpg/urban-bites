"use client";

import { motion } from "framer-motion";

const menuItems = [
  {
    name: "Signature Cappuccino",
    price: "$8",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    category: "Coffee",
  },
  {
    name: "Classic Croissant",
    price: "$6",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop",
    category: "Bakery",
  },
  {
    name: "Grilled Chicken Burger",
    price: "$14",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    category: "Burger",
  },
  {
    name: "Berry Cheesecake",
    price: "$9",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1200&auto=format&fit=crop",
    category: "Dessert",
  },
  {
    name: "Iced Mocha",
    price: "$7",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1200&auto=format&fit=crop",
    category: "Cold Coffee",
  },
  {
    name: "Signature Pasta",
    price: "$16",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
    category: "Main Course",
  },
];

export default function FeaturedMenu() {
  return (
    <section
      id="menu"
      className="bg-zinc-950 py-24 md:py-32"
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
            Featured Menu
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Crafted With Passion
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Explore our most loved dishes and handcrafted beverages,
            prepared fresh every day with premium ingredients.
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full border border-yellow-500/30 px-3 py-1 text-xs text-yellow-400">
                    {item.category}
                  </span>

                  <span className="text-lg font-bold text-yellow-400">
                    {item.price}
                  </span>
                </div>

                <h3 className="mb-3 text-2xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-white/60">
                  Carefully prepared using fresh ingredients
                  and premium recipes for an unforgettable taste.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
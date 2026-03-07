'use client'

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Leaf, Truck, Smartphone, ShoppingBasket } from "lucide-react"


export default function HeroSection() {

  const slides = [
    {
      id: 1,
      icon: <Leaf className="w-16 h-16 sm:w-20 sm:h-20 text-green-400 drop-shadow-lg" />,
      title: "Fresh Organic Groceries 🥬",
      subtitle:
        "Farm-fresh fruits, vegetables, and daily essentials delivered to you.",
      btnText: "Shop Now",
      bg: "https://plus.unsplash.com/premium_photo-1663012860167-220d9d9c8aca?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0",
    },
    {
      id: 2,
      icon: <Truck className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-lg" />,
      title: "Fast & Reliable Delivery 🚚",
      subtitle:
        "We ensure your groceries reach your doorstep in no time.",
      btnText: "Order Now",
      bg: "https://images.unsplash.com/photo-1683553170878-049f180627b0?q=80&w=1450&auto=format&fit=crop&ixlib=rb-4.1.0",
    },
    {
      id: 3,
      icon: <Smartphone className="w-16 h-16 sm:w-20 sm:h-20 text-blue-400 drop-shadow-lg" />,
      title: "Shop Anytime, Anywhere 📱",
      subtitle:
        "Easy and seamless online grocery shopping experience.",
      btnText: "Get Started",
      bg: "https://plus.unsplash.com/premium_photo-1663091378026-7bee6e1c7247?q=80&w=1742&auto=format&fit=crop&ixlib=rb-4.1.0",
    },
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="relative w-[98%] mx-auto mt-28 h-[80vh] rounded-3xl overflow-hidden shadow-2xl">

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[current].bg})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center text-white px-6">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center gap-6 max-w-3xl"
            >
              {/* Icon Circle */}
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-full shadow-lg">
                {slides[current].icon}
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                {slides[current].title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-gray-200 max-w-2xl">
                {slides[current].subtitle}
              </p>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-4 bg-white text-green-700 hover:bg-green-100 px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 flex items-center gap-2"
              >
                <ShoppingBasket className="w-5 h-5" />
                {slides[current].btnText}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index
                ? "bg-white scale-125"
                : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </div>
  )
}

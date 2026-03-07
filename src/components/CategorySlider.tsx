'use client'
import React, { useRef, useEffect, useState, useCallback } from 'react'
import { Apple, Milk, Wheat, Cookie, Flame, Coffee, Heart, Home, Box, Baby, ChevronRight, ChevronLeft } from "lucide-react";
import { motion } from 'motion/react';

const CategorySlider = () => {
    const categories = [
        { id: 1, name: 'Fruits & Vegetables', icon: Apple, color: 'bg-green-100' },
        { id: 2, name: 'Dairy & Eggs', icon: Milk, color: 'bg-yellow-100' },
        { id: 3, name: 'Rice, Atta & Grains', icon: Wheat, color: 'bg-orange-100' },
        { id: 4, name: 'Snacks & Biscuits', icon: Cookie, color: 'bg-pink-100' },
        { id: 5, name: 'Spices & Masalas', icon: Flame, color: 'bg-red-100' },
        { id: 6, name: 'Beverages & Drinks', icon: Coffee, color: 'bg-blue-100' },
        { id: 7, name: 'Personal Care', icon: Heart, color: 'bg-purple-100' },
        { id: 8, name: 'Household Essentials', icon: Home, color: 'bg-lime-100' },
        { id: 9, name: 'Instant & Packaged Food', icon: Box, color: 'bg-teal-100' },
        { id: 10, name: 'Baby & Pet Care', icon: Baby, color: 'bg-rose-100' },
    ];

    const scrollRef = useRef<HTMLDivElement>(null);
    const autoScrollRef = useRef<NodeJS.Timeout | null>(null);
    const directionRef = useRef<1 | -1>(1); // persist direction across intervals
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateScrollButtons = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    };

    const stopAutoScroll = useCallback(() => {
        if (autoScrollRef.current) {
            clearInterval(autoScrollRef.current);
            autoScrollRef.current = null;
        }
    }, []);

    const startAutoScroll = useCallback(() => {
        stopAutoScroll(); // clear any existing interval first

        autoScrollRef.current = setInterval(() => {
            const el = scrollRef.current;
            if (!el) return;

            const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
            const atStart = el.scrollLeft <= 0;

            // Flip direction at boundaries
            if (atEnd) directionRef.current = -1;
            if (atStart) directionRef.current = 1;

            el.scrollBy({ left: directionRef.current * 300, behavior: "smooth" });
        }, 4000);
    }, [stopAutoScroll]);

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return;
        const scrollAmount = direction === "left" ? -300 : 300;
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });

        // Reset the 4s timer after manual click so it doesn't double-fire
        startAutoScroll();
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        updateScrollButtons();
        el.addEventListener("scroll", updateScrollButtons);
        startAutoScroll();

        return () => {
            el.removeEventListener("scroll", updateScrollButtons);
            stopAutoScroll();
        };
    }, [startAutoScroll, stopAutoScroll]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className='w-[90%] md:w-[80%] mx-auto mt-10 relative'
        >
            <h2 className='text-2xl md:text-3xl font-bold text-green-700 mb-6 text-center'>
                🛒 Shop by Category
            </h2>

            {/* Left Button */}
            {canScrollLeft && (
                <button
                    className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-green-100 rounded-full w-10 h-10 flex items-center justify-center transition-all'
                    onClick={() => scroll('left')}
                >
                    <ChevronLeft className='w-6 h-6 text-green-700' />
                </button>
            )}

            {/* Scrollable Container */}
            <div
                ref={scrollRef}
                className='flex gap-6 overflow-x-auto px-10 pb-4 scrollbar-hide scroll-smooth'
                onMouseEnter={stopAutoScroll}
                onMouseLeave={startAutoScroll}
            >
                {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                        <motion.div
                            key={cat.id}
                            whileHover={{ scale: 1.05 }}
                            className={`min-w-[150px] min-h-[170px] flex flex-col items-center justify-center gap-3 rounded-2xl ${cat.color} shadow-md hover:shadow-xl transition-all cursor-pointer p-5`}
                        >
                            <Icon className='w-10 h-10 text-green-700' />
                            <p className='text-center text-sm md:text-base font-semibold text-gray-800'>
                                {cat.name}
                            </p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Right Button */}
            {canScrollRight && (
                <button
                    className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg hover:bg-green-100 rounded-full w-10 h-10 flex items-center justify-center transition-all'
                    onClick={() => scroll('right')}
                >
                    <ChevronRight className='w-6 h-6 text-green-700' />
                </button>
            )}
        </motion.div>
    );
};

export default CategorySlider;
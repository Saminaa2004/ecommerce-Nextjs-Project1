'use client'
import { Boxes, ClipboardCheck, LogOut, Menu, Package, PlusCircle, Search, SearchIcon, ShoppingCart, User, X } from 'lucide-react'
import mongoose from 'mongoose'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { signOut } from 'next-auth/react'
import { createPortal } from 'react-dom'
import { useSelector } from 'react-redux'
import { RootState } from '@/app/redux/store'

interface Iuser {
    id?: mongoose.Types.ObjectId,
    name: string,
    email: string,
    password?: string,
    mobile?: string,
    role: "user" | "dileveyBoy" | "admin",
    image?: string
}

const Nav = ({ user }: { user: Iuser }) => {
    const [open, setOpen] = useState(false)
    const profileDropDown = useRef<HTMLDivElement>(null)
    const [searchbarOpen, setSearchbarOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const { cartData } = useSelector((state:RootState)=> state.cart)

    const sidebar = menuOpen ? createPortal(
        <AnimatePresence>
            <motion.div
                key="sidebar-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className='fixed inset-0 bg-black/40 z-[998]'
                onClick={() => setMenuOpen(false)}
            />
            <motion.div
                key="sidebar"
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 14 }}
                className='fixed top-0 left-0 h-full w-[75%] sm:w-[60%] z-[999] bg-gradient-to-b from-green-800 via-green-700 to-green-900 backdrop-blur-xl border-r border-green-400/20 shadow-[0_0_50px_-10px_rgba(0,255,100,0.3)] flex flex-col p-6 text-white'
            >
                {/* Header */}
                <div className='flex items-center justify-between mb-6'>
                    <h2 className='text-xl font-bold'>Admin Panel</h2>
                    <button onClick={() => setMenuOpen(false)} className='bg-white/20 rounded-full p-1 hover:bg-white/30 transition'>
                        <X className='w-5 h-5 text-white' />
                    </button>
                </div>

                {/* User Info */}
                <div className='flex items-center gap-3 bg-white/10 rounded-2xl px-4 py-3 mb-6'>
                    <div className='w-12 h-12 relative rounded-full bg-green-200 flex items-center justify-center overflow-hidden flex-shrink-0'>
                        {user.image ? <Image src={user.image} alt='user' fill className='object-cover rounded-full' /> : <User className='text-green-700' />}
                    </div>
                    <div>
                        <div className='font-semibold text-white'>{user.name}</div>
                        <div className='text-xs text-green-200 capitalize'>{user.role}</div>
                    </div>
                </div>

                {/* Nav Links */}
                <div className='flex flex-col gap-2'>
                    <Link href={"admin/add-grocery"} className='flex items-center gap-3 bg-white/10 hover:bg-white/20 transition rounded-xl px-4 py-3 font-medium text-white' onClick={() => setMenuOpen(false)}>
                        <PlusCircle className='w-5 h-5' /> Add Grocery
                    </Link>
                    <Link href={""} className='flex items-center gap-3 bg-white/10 hover:bg-white/20 transition rounded-xl px-4 py-3 font-medium text-white' onClick={() => setMenuOpen(false)}>
                        <Boxes className='w-5 h-5' /> View Grocery
                    </Link>
                    <Link href={"/admin/manage-orders"} className='flex items-center gap-3 bg-white/10 hover:bg-white/20 transition rounded-xl px-4 py-3 font-medium text-white' onClick={() => setMenuOpen(false)}>
                        <ClipboardCheck className='w-5 h-5' /> Manage Orders
                    </Link>
                </div>
                <div className='my-5 border-t border-white/20'></div>
                <div className='flex items-center gap-3 text-red-300 font-semibold mt-auto hover: bg-red-500/20 p-3 rounded-lg transition-all' onClick={async() =>  await signOut({callbackUrl:"/"})}>
                  <LogOut className='w-5 h-5 text-red-300' />
                  Log Out
                </div>
            </motion.div>
        </AnimatePresence>,
        document.body
    ) : null

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (profileDropDown.current && !profileDropDown.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div className='w-[95%] fixed top-4 left-1/2 -translate-x-1/2 bg-linear-to-r from-green-500 to-green-700 rounded-2xl shadow-xl shadow-black/30 flex justify-between items-center h-20 px-4 md:px-8 z-50'>
            <Link href={"/"} className='text-white font-extrabold text-2xl sm:text-3xl tracking-wide hover:scale-105 transition-transform'>
                Snapcart
            </Link>

            {user.role == "user" && <form className='hidden md:flex items-center bg-white rounded-full px-4 py-2 w-1/2 max-w-lg shadow-md'>
                <Search className='text-gray-500 w-5 h-5 mr-2' />
                <input type='text' placeholder='Search groceries ...' className='w-full outline-none text-gray-700 placeholder-gray-500' />
            </form>}

            <div className='flex items-center gap-3 md:gap-4 relative'>
                {user.role == "user" && <>
                    <div className='bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md hover:scale-105 transition md:hidden' onClick={() => setSearchbarOpen(prev => !prev)}>
                        <SearchIcon className='w-6 h-6 text-green-600' />
                    </div>
                    <Link href={"/user/cart"} className='relative bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md hover:scale-105 transition'>
                        <ShoppingCart className='text-green-600 w-6 h-6' />
                        <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold shadow'>{cartData.length}</span>
                    </Link>
                </>}

                {user.role == "admin" &&
                    <>
                        <div className='hidden md:flex items-center gap-4'>
                            <Link href={"/admin/add-grocery"} className='flex items-center gap-2 bg-white text-green-700 font-semibold px-4 py-2 rounded-full hover:bg-green-100 transition-all'>
                                <PlusCircle className='w-5 h-5' /> Add Grocery
                            </Link>
                            <Link href={""} className='flex items-center gap-2 bg-white text-green-700 font-semibold px-4 py-2 rounded-full hover:bg-green-100 transition-all'>
                                <Boxes className='w-5 h-5' /> View Grocery
                            </Link>
                            <Link href={"/admin/manage-orders"} className='flex items-center gap-2 bg-white text-green-700 font-semibold px-4 py-2 rounded-full hover:bg-green-100 transition-all'>
                                <ClipboardCheck className='w-5 h-5' /> Manage Order
                            </Link>
                        </div>
                        {/* Fixed: was 'flec' typo, now 'flex' */}
                        <div className='md:hidden bg-white text-green-700 rounded-full w-10 h-10 flex items-center justify-center shadow-md cursor-pointer' onClick={() => setMenuOpen(prev => !prev)}>
                            <Menu className='text-green-600 w-6 h-6' />
                        </div>
                    </>
                }

                <div className='relative' ref={profileDropDown}>
                    <div className='bg-white rounded-full w-11 h-11 flex items-center justify-center overflow-hidden shadow-md hover:scale-105 transition-transform cursor-pointer' onClick={() => setOpen(prev => !prev)}>
                        {user.image ? <Image src={user.image} alt='user' fill className='object-cover rounded-full' /> : <User />}
                    </div>
                    <AnimatePresence>
                        {open && <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            className='absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 p-3 z-[999]'
                        >
                            <div className='flex items-center gap-3 px-3 py-2 border-b border-gray-100'>
                                <div className='w-10 h-10 relative rounded-full bg-green-200 flex items-center justify-center overflow-hidden'>
                                    {user.image ? <Image src={user.image} alt='user' fill className='object-cover rounded-full' /> : <User />}
                                </div>
                                <div>
                                    <div className='text-gray-800 font-semibold'>{user.name}</div>
                                    <div className='text-xs text-gray-500 capitalize'>{user.role}</div>
                                </div>
                            </div>
                            {user.role == "user" && <Link href={'/user/my-order'} className='flex items-center gap-2 p-3 hover:bg-green-50 rounded-lg text-gray-700 font-medium' onClick={() => setOpen(false)}>
                                <Package className='w-5 h-5 text-green-500' />
                                My Orders
                            </Link>}

                            <button className='flex items-center gap-2 w-full text-left p-3 hover:bg-red-50 rounded-lg text-gray-700 font-medium' onClick={() => { setOpen(false); signOut({ callbackUrl: "/login" }) }}>
                                <LogOut className='w-5 h-5 text-red-500' />
                                Log Out
                            </button>
                        </motion.div>}
                    </AnimatePresence>

                    <AnimatePresence>
                        {searchbarOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.4 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className='fixed top-24 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-full shadow-lg z-40 flex items-center px-4 py-2'
                            >
                                <Search className='text-gray-500 w-5 h-5 mr-2' />
                                <form className='grow'>
                                    <input type='text' placeholder='Search groceries ...' className='w-full outline-none text-gray-700 placeholder-gray-500' />
                                </form>
                                <button onClick={() => setSearchbarOpen(false)}>
                                    <X className='text-gray-500 w-5 h-5' />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Fixed: was {Sidebar} (imported icon component), now {sidebar} (the portal variable) */}
            {sidebar}
        </div>
    )
}

export default Nav
'use client'
import React, { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Bike, User, UserCog } from 'lucide-react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

type Role = "admin" | "user" | "deliveryBoy"

interface RoleOption {
    id: Role
    label: string
    icon: React.ElementType
}

const EditMobileandUser = () => {
    const router = useRouter()
    const { update } = useSession()

    const [roles, setRoles] = useState<RoleOption[]>([
        { id: "admin", label: "Admin", icon: UserCog },
        { id: "user", label: "User", icon: User },
        { id: "deliveryBoy", label: "Delivery Boy", icon: Bike }
    ])
    const [selectedRole, setSelectedRole] = useState<Role | "">("")
    const [mobile, setMobile] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const isValidMobile = /^\d{10}$/.test(mobile)

    // ✅ Fixed: now called on mount
    useEffect(() => {
        checkForAdmin()
    }, [])

    const checkForAdmin = async () => {
        try {
            const result = await axios.get('/api/check-for-admin')
            if (result.data.adminExist) {
                setRoles(prev => prev.filter(r => r.id !== "admin"))
            }
        } catch (error) {
            console.error("Failed to check for admin:", error)
        }
    }

    const handleEdit = async () => {
        if (!selectedRole || !isValidMobile) return
        setLoading(true)
        setError("")
        try {
            const result = await axios.post('/api/user/edit-role-mobile', {
                role: selectedRole,
                mobile
            })
            await update({ role: selectedRole })
            console.log(result.data)
            router.push("/")
        } catch (error) {
            console.error(error)
            setError("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex flex-col items-center min-h-screen p-6 w-full'>

            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='text-3xl md:text-4xl font-extrabold text-green-700 text-center mt-8'>
                Select Your Role
            </motion.h1>

            <div className='flex flex-col md:flex-row justify-center items-center gap-6 mt-10'>
                {roles.map((role) => {
                    const Icon = role.icon
                    const isSelected = selectedRole === role.id
                    return (
                        <motion.div
                            key={role.id}
                            whileTap={{ scale: 0.94 }}
                            onClick={() => setSelectedRole(role.id)}
                            className={`flex flex-col items-center justify-center w-48 h-44 rounded-2xl border-2 transition-all cursor-pointer
                            ${isSelected
                                    ? "border-green-600 bg-green-100 shadow-lg"
                                    : "border-gray-300 bg-white hover:border-green-400"
                                }`}>
                            <Icon className='w-10 h-10 mb-2' />
                            <span className='font-medium text-gray-700'>{role.label}</span>
                        </motion.div>
                    )
                })}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className='flex flex-col items-center mt-10'>
                <label htmlFor='mobile' className='text-gray-700 font-medium mb-2'>
                    Enter Your Mobile Number
                </label>
                <input
                    type='tel'
                    id='mobile'
                    maxLength={10}
                    className='w-64 md:w-80 px-4 py-3 rounded-xl border border-gray-300
                    focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800'
                    placeholder="Eg: 0000000000"
                    onChange={(e) => setMobile(e.target.value)}
                />
                {/* ✅ Mobile validation feedback */}
                {mobile.length > 0 && !isValidMobile && (
                    <p className='text-red-500 text-sm mt-1'>Please enter a valid 10-digit mobile number</p>
                )}
            </motion.div>

            {/* ✅ API error feedback */}
            {error && (
                <p className='text-red-500 text-sm mt-4'>{error}</p>
            )}

            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                disabled={!isValidMobile || !selectedRole || loading}
                className={`inline-flex items-center justify-center gap-2 font-semibold py-3 px-8 rounded-2xl shadow-md transition-all duration-200 w-[200px] mt-20
                ${selectedRole && isValidMobile && !loading
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}
                onClick={handleEdit}>
                {loading ? "Please wait..." : <> Go To Home <ArrowRight /></>}
            </motion.button>

        </div>
    )
}

export default EditMobileandUser
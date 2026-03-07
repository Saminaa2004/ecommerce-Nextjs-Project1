"use client"

import { useState, FormEvent } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, PlusCircle, Upload, CheckCircle } from "lucide-react"
import axios from "axios"

const categories = [
  "Fruits & Vegetables",
  "Dairy & Eggs",
  "Rice, Atta & Grains",
  "Snacks & Biscuits",
  "Spices & Masalas",
  "Beverages & Drinks",
  "Personal Care",
  "Household Essentials",
  "Instant & Packaged Food",
  "Baby & Pet Care"
]

const units = ["kg", "g", "liter", "ml", "piece", "pack"]

export default function AddGrocery() {
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [unit, setUnit] = useState("")
  const [price, setPrice] = useState("")
  const [preview, setPreview] = useState<string | null>(null)
  const [backendImage, setBackendImage] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    const file = files[0]
    setBackendImage(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("category", category)
      formData.append("price", price)
      formData.append("unit", unit)

      if (backendImage) {
        formData.append("image", backendImage)
      }

      const result = await axios.post("/api/admin/add-grocery", formData)
      console.log(result.data)

      // Show success popup
      setShowSuccess(true)

      // After 2 seconds, hide popup and refresh
      setTimeout(() => {
        setShowSuccess(false)
        window.location.reload()
      }, 2000)

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white py-16 px-4 relative">

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 bg-white border border-green-200 shadow-2xl rounded-2xl px-8 py-5 flex items-center gap-4"
          >
            <div className="bg-green-100 p-2 rounded-full">
              <CheckCircle className="text-green-600 w-7 h-7" />
            </div>
            <div>
              <p className="text-green-700 font-bold text-lg">Grocery Added Successfully!</p>
              <p className="text-gray-400 text-sm">The page will refresh shortly...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back Button */}
      <Link
        href="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-green-700 font-semibold bg-white px-4 py-2 rounded-full shadow-md hover:bg-green-100 hover:shadow-lg transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="hidden md:flex">Back to home</span>
      </Link>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white w-full max-w-3xl shadow-2xl rounded-3xl border border-green-100 p-8"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3">
            <PlusCircle className="text-green-600 w-8 h-8" />
            <h1 className="text-xl font-bold">Add Your Grocery</h1>
          </div>
          <p className="text-gray-500 mt-2 text-center text-sm">
            Fill out the details below to add a new grocery item.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

          {/* Grocery Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Grocery Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="eg sweets, Milk ..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 transition-all"
            />
          </div>

          {/* Category + Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 bg-white"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Unit <span className="text-red-500">*</span>
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 bg-white"
              >
                <option value="">Select Unit</option>
                {units.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Price <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              placeholder="eg 120"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 transition-all"
            />
          </div>

          {/* Image Upload */}
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <label
              htmlFor="image"
              className="cursor-pointer flex items-center justify-center gap-2 
              bg-green-50 text-green-700 font-semibold 
              border border-green-200 rounded-xl px-6 py-3 
              hover:bg-green-100 transition-all w-full sm:w-auto"
            >
              <Upload className="w-5 h-5" />
              Upload image
            </label>

            <input
              type="file"
              id="image"
              accept="image/*"
              hidden
              onChange={handleImageChange}
            />

            {preview && (
              <Image
                src={preview}
                width={100}
                height={100}
                alt="preview"
                className="rounded-xl shadow-md border border-gray-200 object-cover"
              />
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.95 }}
            type="submit"
            disabled={loading}
            className="mt-4 w-full bg-gradient-to-r 
            from-green-500 to-green-700 text-white 
            font-semibold py-3 rounded-xl shadow-lg 
            hover:shadow-xl transition-all disabled:opacity-60 
            disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Adding...
              </>
            ) : (
              "Add Grocery"
            )}
          </motion.button>

        </form>
      </motion.div>
    </div>
  )
}
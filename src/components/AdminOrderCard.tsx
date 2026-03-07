// "use client"

// import { useState } from "react"
// import { motion } from "motion/react"
// import {
//   Package,
//   User,
//   Phone,
//   MapPin,
//   CreditCard,
//   Truck,
//   Clock,
//   ChevronDown,
//   ChevronUp,
// } from "lucide-react"

// import React from "react"
// import Image from "next/image"
// import { IOrder } from "@/models/order.model"
// import axios from "axios"

// function AdminOrderCard({ order }: { order: IOrder }) {
//   const [expanded, setExpanded] = useState(false)
//   const [status, setStatus] = useState<string>(order.status || "pending")
//   const [loading, setLoading] = useState(false)

//   // ✅ Only 2 statuses
//   const statusOptions = ["pending", "out of delivery"]

//   const updateStatus = async (orderId: string, newStatus: string) => {
//     try {
//       setLoading(true)

//       await axios.post(
//         `/api/admin/update-order-status/${orderId}`,
//         { status: newStatus }
//       )

//       setStatus(newStatus)
//     } catch (error) {
//       console.log("Status update error:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const items = order.items || (order as any).item || []

//   // ✅ Status color (2 only)
//   const statusColor =
//     status === "pending"
//       ? "bg-yellow-100 text-yellow-700"
//       : "bg-blue-100 text-blue-700"

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden"
//     >
//       {/* TOP */}
//       <div className="p-4">
//         <div className="flex justify-between items-start">

//           {/* LEFT */}
//           <div className="space-y-1.5">

//             <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
//               <Package size={14} />
//               Order #{order._id?.toString().slice(-6)}
//             </div>

//             <span
//               className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${
//                 order.isPaid
//                   ? "text-green-600 border-green-500"
//                   : "text-red-500 border-red-400"
//               }`}
//             >
//               {order.isPaid ? "Paid" : "Unpaid"}
//             </span>

//             <div className="flex items-center gap-2 text-xs text-gray-500">
//               <Clock size={13} />
//               {new Date(order.createdAt).toLocaleString()}
//             </div>

//             <div className="flex items-center gap-2 text-sm text-gray-700">
//               <User size={14} className="text-green-600" />
//               {order?.address?.fullname}
//             </div>

//             <div className="flex items-center gap-2 text-sm text-gray-700">
//               <Phone size={14} className="text-green-600" />
//               {order?.address?.mobile}
//             </div>

//             <div className="flex items-start gap-2 text-sm text-gray-600">
//               <MapPin size={14} className="text-green-600 mt-0.5" />
//               <span>
//                 {[
//                   order?.address?.fullAddress,
//                   order?.address?.city,
//                   order?.address?.state,
//                   order?.address?.pincode,
//                 ]
//                   .filter(Boolean)
//                   .join(", ")}
//               </span>
//             </div>

//             <div className="flex items-center gap-2 text-sm text-gray-600">
//               <CreditCard size={14} className="text-green-600" />
//               {order.paymentMethod}
//             </div>

//           </div>

//           {/* RIGHT */}
//           <div className="flex flex-col items-end gap-2">

//             <span
//               className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColor}`}
//             >
//               {status}
//             </span>

//             <select
//               value={status}
//               disabled={loading}
//               className="border border-gray-300 text-xs rounded-md px-2 py-1"
//               onChange={(e) =>
//                 updateStatus(order._id!.toString(), e.target.value)
//               }
//             >
//               {statusOptions.map((s) => (
//                 <option key={s} value={s}>
//                   {s.toUpperCase()}
//                 </option>
//               ))}
//             </select>

//           </div>
//         </div>
//       </div>

//       {/* ITEM DROPDOWN */}
//       <div className="border-t border-b px-4 py-2 bg-gray-50">
//         <button
//           onClick={() => setExpanded(!expanded)}
//           className="flex items-center gap-2 text-sm text-green-600 font-medium"
//         >
//           {expanded ? (
//             <>
//               <ChevronUp size={14} />
//               Hide Items
//             </>
//           ) : (
//             <>
//               <ChevronDown size={14} />
//               View {items.length} Items
//             </>
//           )}
//         </button>
//       </div>

//       {/* ITEMS */}
//       {expanded && (
//         <div className="px-4 py-3 space-y-2">
//           {items.map((item: any, i: number) => (
//             <div key={i} className="flex justify-between items-center text-sm">

//               <div className="flex gap-2 items-center">
//                 {item.image && (
//                   <Image
//                     src={item.image}
//                     alt=""
//                     width={36}
//                     height={36}
//                     className="rounded"
//                   />
//                 )}

//                 <div>
//                   <p className="text-gray-800">{item.name}</p>
//                   <p className="text-xs text-gray-400">
//                     {item.quantity} × ₹{item.price}
//                   </p>
//                 </div>
//               </div>

//               <p className="font-medium">
//                 ₹{item.quantity * item.price}
//               </p>

//             </div>
//           ))}
//         </div>
//       )}

//       {/* BOTTOM */}
//       <div className="border-t px-4 py-2 flex justify-between items-center bg-gray-50 text-sm">
//         <div className="flex items-center gap-2 text-gray-600">
//           <Truck size={14} className="text-green-600" />
//           Delivery:
//           <span className="text-green-600 font-medium ml-1">
//             {status}
//           </span>
//         </div>

//         <span className="font-semibold text-gray-800">
//           Total: ₹{order.totalAmount}
//         </span>
//       </div>

//     </motion.div>
//   )
// }

// export default AdminOrderCard


"use client"

import { useState } from "react"
import { motion } from "motion/react"
import {
  Package,
  User,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

import React from "react"
import Image from "next/image"
import { IOrder } from "@/models/order.model"
import axios from "axios"

function AdminOrderCard({ order }: { order: IOrder }) {
  const [expanded, setExpanded] = useState(false)
  const [status, setStatus] = useState<string>(order.status || "pending")
  const [loading, setLoading] = useState(false)

  // ✅ Only 2 statuses
  const statusOptions = ["pending", "out of delivery"]

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      setLoading(true)

      const result = await axios.post(
        `/api/admin/update-order-status/${orderId}`,
        { status: newStatus }
      )

      setStatus(newStatus)
      console.log(result.data)
    } catch (error) {
      console.log("Status update error:", error)
    } finally {
      setLoading(false)
    }
  }

  // ✅ FIX 6: use order.item (singular) directly — matches IOrder model definition
  const items = order.item || []

  // ✅ Status color (2 only)
  const statusColor =
    status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-blue-100 text-blue-700"

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden"
    >
      {/* TOP */}
      <div className="p-4">
        <div className="flex justify-between items-start">

          {/* LEFT */}
          <div className="space-y-1.5">

            <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
              <Package size={14} />
              Order #{order._id?.toString().slice(-6)}
            </div>

            <span
              className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${
                order.isPaid
                  ? "text-green-600 border-green-500"
                  : "text-red-500 border-red-400"
              }`}
            >
              {order.isPaid ? "Paid" : "Unpaid"}
            </span>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock size={13} />
              {new Date(order.createdAt!).toLocaleString()}
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <User size={14} className="text-green-600" />
              {order?.address?.fullname}
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Phone size={14} className="text-green-600" />
              {order?.address?.mobile}
            </div>

            <div className="flex items-start gap-2 text-sm text-gray-600">
              <MapPin size={14} className="text-green-600 mt-0.5" />
              <span>
                {[
                  order?.address?.fullAddress,
                  order?.address?.city,
                  order?.address?.state,
                  order?.address?.pincode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <CreditCard size={14} className="text-green-600" />
              {order.paymentMethod}
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end gap-2">

            <span
              className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColor}`}
            >
              {status}
            </span>

            <select
              value={status}
              disabled={loading}
              className="border border-gray-300 text-xs rounded-md px-2 py-1"
              onChange={(e) =>
                updateStatus(order._id!.toString(), e.target.value)
              }
            >
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s.toUpperCase()}
                </option>
              ))}
            </select>

          </div>
        </div>
      </div>

      {/* ITEM DROPDOWN */}
      <div className="border-t border-b px-4 py-2 bg-gray-50">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm text-green-600 font-medium"
        >
          {expanded ? (
            <>
              <ChevronUp size={14} />
              Hide Items
            </>
          ) : (
            <>
              <ChevronDown size={14} />
              View {items.length} Items
            </>
          )}
        </button>
      </div>

      {/* ITEMS */}
      {expanded && (
        <div className="px-4 py-3 space-y-2">
          {items.map((item: any, i: number) => (
            <div key={i} className="flex justify-between items-center text-sm">

              <div className="flex gap-2 items-center">
                {item.image && (
                  <Image
                    src={item.image}
                    alt=""
                    width={36}
                    height={36}
                    className="rounded"
                  />
                )}

                <div>
                  <p className="text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">
                    {item.quantity} × ₹{item.price}
                  </p>
                </div>
              </div>

              <p className="font-medium">
                ₹{item.quantity * item.price}
              </p>

            </div>
          ))}
        </div>
      )}

      {/* BOTTOM */}
      <div className="border-t px-4 py-2 flex justify-between items-center bg-gray-50 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <Truck size={14} className="text-green-600" />
          Delivery:
          <span className="text-green-600 font-medium ml-1">
            {status}
          </span>
        </div>

        <span className="font-semibold text-gray-800">
          Total: ₹{order.totalAmount}
        </span>
      </div>

    </motion.div>
  )
}

export default AdminOrderCard
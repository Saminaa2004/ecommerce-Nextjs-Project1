'use client';

import { ArrowLeft, CreditCard, MapPin, ChevronDown, ChevronUp, Truck } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { IOrder } from '@/models/order.model';
import Image from 'next/image';

function MyOrder() {
  const router = useRouter();
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const res = await axios.get('/api/user/my-order');
        const data = res.data.orders || res.data.order || res.data || [];
        setOrders(data);
      } catch (e) {
        console.log(e);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    getOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#eaf4ee] flex justify-center items-start pt-28">
        <p className="text-gray-500 text-sm">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eaf4ee]">
      {/* HEADER */}
      <div className="">
        <div className="max-w-2xl mx-auto flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => router.push('/')}
            className="text-[#2e7d4f] hover:bg-green-50 rounded-full p-1 transition"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="font-semibold text-[17px] text-gray-800">My Orders</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto pt-[90px] px-4 py-4 space-y-4">
        {orders.length === 0 ? (
          <div className="text-center text-gray-400 mt-20 text-sm">No orders found.</div>
        ) : (
          orders.map((order, i) => <OrderCard key={i} order={order} />)
        )}
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: IOrder }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Top section */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-[15px] text-gray-800">
              order #{order._id?.toString().slice(-6)}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              {new Date(order.createdAt!).toLocaleString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          {/* Badges */}
          <div className="flex gap-2 items-center">
            <span
              className={`px-3 py-1 text-[12px] font-semibold rounded-full border ${
                order.isPaid
                  ? 'bg-white text-green-600 border-green-500'
                  : 'bg-white text-red-500 border-red-400'
              }`}
            >
              {order.isPaid ? 'Paid' : 'Unpaid'}
            </span>
            <span className="px-3 py-1 text-[12px] font-semibold rounded-full bg-white text-gray-800 border border-gray-800">
              {order.status}
            </span>
          </div>
        </div>

        {/* Payment method */}
        <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
          <CreditCard size={15} className="text-green-500" />
          <span>{order.paymentMethod}</span>
        </div>

        {/* Address */}
        <div className="flex items-start gap-2 mt-2 text-sm text-gray-500 leading-snug">
          <MapPin size={15} className="text-green-500 mt-0.5 shrink-0" />
          <span>
            {[
              order.address.fullAddress,
              order.address.city,
              order.address.state,
              order.address.pincode,
            ]
              .filter(Boolean)
              .join(', ')}
          </span>
        </div>

        {/* Toggle items */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1.5 mt-3 text-[13px] font-medium text-green-600 hover:text-green-700 transition"
        >
          <span className="w-4 h-4 rounded-full border border-green-500 flex items-center justify-center">
            {open ? (
              <ChevronUp size={10} className="text-green-600" />
            ) : (
              <ChevronDown size={10} className="text-green-600" />
            )}
          </span>
          {open ? 'Hide Order Items' : `view ${order.item.length} Item${order.item.length > 1 ? 's' : ''}`}
        </button>
      </div>

      {/* Items list */}
      {open && (
        <div className="px-4 pb-3 space-y-2">
          {order.item.map((it, i) => (
            <React.Fragment key={i}>
              <div className="flex justify-between items-center py-2">
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 rounded-md overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
                    <Image src={it.image} alt={it.name} width={40} height={40} className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{it.name}</p>
                    <p className="text-xs text-gray-400">
                      {it.quantity} x {it.unit}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-800">
                  ₹{Number(it.price) * it.quantity}
                </p>
              </div>
              {i < order.item.length - 1 && <div className="h-px bg-gray-100" />}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Bottom bar */}
      <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100 bg-gray-50/60">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Truck size={15} className="text-green-500" />
          <span>
            Delivery:{' '}
            <span className="text-green-600 font-medium">{order.status}</span>
          </span>
        </div>
        <p className="text-sm font-bold text-gray-800">Total: ₹{order.totalAmount}</p>
      </div>
    </div>
  );
}

export default MyOrder;
'use client';

import { IOrder } from '@/models/order.model';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import AdminOrderCard from '@/components/AdminOrderCard';

const ManageOrders = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getOrders = async () => {
      try {
        const result = await axios.get('/api/admin/get-orders');
        const data =
          result.data.orders || result.data.order || result.data || [];
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log(error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    getOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* HEADER */}
      <div className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white shadow-sm border-b z-50">
        <div className="max-w-3xl mx-auto flex items-center gap-4 px-4 py-3">
          <button
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 active:scale-95 transition"
            onClick={() => router.push('/')}
          >
            <ArrowLeft size={24} className="text-green-700" />
          </button>

          <h1 className="text-xl font-bold text-gray-800">Manage Orders</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div
        className="max-w-3xl mb-8 mx-auto px-4 pb-8 flex flex-col gap-6"
        style={{ paddingTop: '80px' }}
      >
        {loading ? (
          <p className="text-center text-gray-500 mt-10">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">No Orders Found</p>
        ) : (
          orders.map((order) => (
            <AdminOrderCard key={order._id?.toString()} order={order} />
          ))
        )}
      </div>
    </div>
  );
};

export default ManageOrders;

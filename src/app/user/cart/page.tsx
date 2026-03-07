'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ShoppingBasket, Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/app/redux/store';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '@/app/redux/cartSlice';
import { useRouter } from 'next/navigation';

function CartPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { cartData } = useSelector((state: RootState) => state.cart);
  const router = useRouter();

  const subTotal = cartData.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const deliveryFee = 0;
  const finalTotal = subTotal + deliveryFee;

  return (
    <div className="w-[95%] sm:w-[90%] md:w-[80%] mx-auto mt-8 mb-24 relative">
      {/* Back Button */}
      <Link
        href="/"
        className="flex items-center gap-2 text-green-700 hover:text-green-800 font-medium transition-all mb-6"
      >
        <ArrowLeft size={20} />
        <span className="hidden sm:inline">Back to home</span>
      </Link>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-700 text-center mb-10"
      >
        🛒 Your Shopping Cart
      </motion.h2>

      {/* Empty Cart */}
      {cartData.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center py-20 bg-white rounded-2xl shadow-md"
        >
          <ShoppingBasket className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-6">
            Your Cart is empty. Add some groceries to continue shopping!
          </p>
          <Link
            href="/"
            className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-all inline-block font-medium"
          >
            Continue Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Cart Items - 3/4 */}
          <div className="lg:col-span-3 space-y-5">
            <AnimatePresence>
              {cartData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col sm:flex-row items-center bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  {/* Image */}
                  <div className="relative w-32 h-32 rounded-xl overflow-hidden bg-gray-50">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-3 transition-transform duration-300 hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="mt-4 sm:mt-0 sm:ml-4 flex-1 text-center sm:text-left">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {item.unit}
                    </p>
                    <p className="text-green-700 font-bold mt-1 text-sm sm:text-base">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-center sm:justify-end gap-3 mt-3 sm:mt-0 bg-gray-50 px-3 py-2 rounded-full">
                    <button
                      className="bg-white p-1.5 rounded-full border border-gray-200 hover:bg-green-100 transition-all"
                      onClick={() => dispatch(decreaseQuantity(item._id))}
                    >
                      <Minus size={14} className="text-green-700" />
                    </button>
                    <span className="font-semibold text-gray-800 w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      className="bg-white p-1.5 rounded-full border border-gray-200 hover:bg-green-100 transition-all"
                      onClick={() => dispatch(increaseQuantity(item._id))}
                    >
                      <Plus size={14} className="text-green-700" />
                    </button>
                  </div>

                  {/* Delete Button */}
                  <button
                    className="sm:ml-4 mt-3 sm:mt-0 text-red-500 hover:text-red-700 transition-all"
                    onClick={() => dispatch(removeFromCart(item._id))}
                  >
                    <Trash2 size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary - 1/4 */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-md p-5 sticky top-4">
              <motion.h3
                className="text-lg font-bold text-gray-800 mb-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                Order Summary
              </motion.h3>

              <motion.div
                className="flex justify-between text-sm text-gray-600 mb-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <span>Subtotal</span>
                <span className="text-green-600">₹{subTotal}</span>
              </motion.div>

              <motion.div
                className="flex justify-between text-sm text-gray-600 mb-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <span>Delivery Fee</span>
                <span className="text-green-600">₹{deliveryFee}</span>
              </motion.div>

              <motion.hr
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              />

              <motion.div
                className="flex justify-between text-base font-bold text-gray-800 mt-4 mb-5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.7 }}
              >
                <span>Final Total</span>
                <span className="text-green-600">₹{finalTotal}</span>
              </motion.div>

              <motion.button
                className="w-full bg-green-600 text-white py-3 rounded-full font-medium"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
                whileHover={{ scale: 1.03, backgroundColor: '#15803d' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push("/user/checkout")}
              >
                Proceed to Checkout
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
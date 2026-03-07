"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const OrderSuccess = () => {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #f0fdf4 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative blobs */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, #16a34a, #4ade80)",
          top: -100,
          right: -100,
          filter: "blur(60px)",
        }}
      />
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, #22c55e, #86efac)",
          bottom: -80,
          left: -80,
          filter: "blur(60px)",
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(20px)",
          borderRadius: 24,
          padding: "60px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 480,
          width: "90%",
          boxShadow: "0 20px 60px rgba(22,163,74,0.12), 0 4px 16px rgba(0,0,0,0.06)",
          border: "1px solid rgba(74,222,128,0.3)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Checkmark Circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5, type: "spring", stiffness: 200, damping: 14 }}
          style={{ marginBottom: 28 }}
        >
          <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
            {/* Circle background */}
            <motion.circle
              cx="45"
              cy="45"
              r="42"
              fill="#f0fdf4"
              stroke="#16a34a"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.4, duration: 0.7, ease: "easeInOut" }}
            />
            {/* Animated ring */}
            <motion.circle
              cx="45"
              cy="45"
              r="42"
              fill="none"
              stroke="#16a34a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="264"
              initial={{ strokeDashoffset: 264 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease: "easeInOut" }}
            />
            {/* Checkmark */}
            <motion.path
              d="M26 46L38 58L64 32"
              stroke="#16a34a"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.8, duration: 0.5, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: "#15803d",
            margin: "0 0 12px 0",
            letterSpacing: "-0.3px",
          }}
        >
          Order Placed Successfully
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          style={{
            fontSize: 14,
            color: "#4b7a57",
            lineHeight: 1.7,
            margin: "0 0 32px 0",
            maxWidth: 320,
          }}
        >
          Thank you for shopping with us! Your order has been placed and is being processed. You can
          track its progress in your{" "}
          <span style={{ color: "#16a34a", fontWeight: 600 }}>My Orders</span> section.
        </motion.p>

        {/* Box icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.9, duration: 0.5, type: "spring", stiffness: 180, damping: 12 }}
          style={{ marginBottom: 36 }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
              <rect width="52" height="52" rx="14" fill="#dcfce7" />
              <path
                d="M26 12L38 18.5V31.5L26 38L14 31.5V18.5L26 12Z"
                stroke="#16a34a"
                strokeWidth="2"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M26 12V38M14 18.5L26 25L38 18.5"
                stroke="#16a34a"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Button */}
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.5 }}
          whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(22,163,74,0.35)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push("/user/my-order")}
          style={{
            background: "linear-gradient(135deg, #16a34a, #22c55e)",
            color: "#fff",
            border: "none",
            borderRadius: 50,
            padding: "14px 32px",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 10,
            letterSpacing: "0.2px",
          }}
        >
          Go to My Orders
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
import React from "react";
import { motion } from "framer-motion";

export default function HabitCard({ habit, onDone }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
      style={{
        padding: "20px",
        margin: "20px auto",
        maxWidth: "500px",
        backgroundColor: "#111",
        color: "gold",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 5px 15px rgba(255, 215, 0, 0.3)",
      }}
    >
      <h2 style={{ fontFamily: "Montserrat, sans-serif" }}>{habit.title}</h2>
      <p style={{ fontFamily: "Open Sans, sans-serif" }}>{habit.description}</p>
      <i style={{ color: "#FFFACD" }}>{habit.motivation}</i>
      <br />
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        style={{
          marginTop: "15px",
          padding: "12px 25px",
          borderRadius: "8px",
          backgroundColor: "gold",
          color: "#111",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer",
          boxShadow: "0 3px 8px rgba(255, 215, 0, 0.5)",
        }}
        onClick={onDone}
      >
        I DID IT ✅
      </motion.button>
      {habit.premium && (
        <div style={{
          marginTop: "10px",
          padding: "5px 10px",
          backgroundColor: "#FFA500",
          color: "#111",
          borderRadius: "5px",
          fontWeight: "bold",
          display: "inline-block"
        }}>
          PREMIUM
        </div>
      )}
    </motion.div>
  );
}

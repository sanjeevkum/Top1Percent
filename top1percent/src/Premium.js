import React from "react";
import confetti from "canvas-confetti";

export default function Premium() {
  const handleSubscribe = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    alert("Premium unlocked! 🎉"); // placeholder
  };

  return (
    <div style={{
      padding: "20px",
      maxWidth: "500px",
      margin: "50px auto",
      textAlign: "center",
      color: "gold",
      backgroundColor: "#111",
      borderRadius: "12px",
      boxShadow: "0 5px 15px rgba(255, 215, 0, 0.3)"
    }}>
      <h2 style={{ fontFamily: "Montserrat, sans-serif" }}>Unlock Top 1% Routines</h2>
      <p style={{ fontFamily: "Open Sans, sans-serif" }}>
        Get 5 extra curated habits every week for elite performance.
      </p>
      <button
        style={{
          padding: "12px 25px",
          borderRadius: "8px",
          backgroundColor: "gold",
          color: "#111",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer",
          boxShadow: "0 3px 8px rgba(255, 215, 0, 0.5)"
        }}
        onClick={handleSubscribe}
      >
        Subscribe ₹299 / month
      </button>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import HabitCard from "./HabitCard.js";
import Premium from "./Premium.js";
import habitsData from "./habits.json";
import { AnimatePresence, motion } from "framer-motion";

function App() {
  const [habits, setHabits] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [streak, setStreak] = useState(parseInt(localStorage.getItem("streak")) || 0);
  const [showStreakPopup, setShowStreakPopup] = useState(false);

  useEffect(() => {
    setHabits(habitsData);
  }, []);

  const handleDone = () => {
    const newStreak = streak + 1;
    setStreak(newStreak);
    localStorage.setItem("streak", newStreak);
    setCurrentIndex((currentIndex + 1) % habits.length);

    // show streak popup for 1 second
    setShowStreakPopup(true);
    setTimeout(() => setShowStreakPopup(false), 1000);
  };

  if (!habits.length) return <div>Loading...</div>;

  const habit = habits[currentIndex];

  return (
    <div style={{
      backgroundColor: "#111",
      minHeight: "100vh",
      padding: "20px",
      textAlign: "center"
    }}>
      <h1 style={{ color: "gold", fontFamily: "Montserrat, sans-serif" }}>Top 1 Percent</h1>
      <HabitCard habit={habit} onDone={handleDone} />
      <p style={{ color: "white", fontFamily: "Open Sans, sans-serif", marginTop: "10px" }}>
        🔥 Streak: {streak} days
      </p>

      {habit.premium && <Premium />}

      <AnimatePresence>
        {showStreakPopup && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1.5 }}
            exit={{ scale: 0 }}
            style={{
              position: "fixed",
              top: "30%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontSize: "32px",
              color: "#FFD700",
              fontWeight: "bold",
              textShadow: "0 0 10px #FFD700",
              pointerEvents: "none",
            }}
          >
            +1 🔥
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

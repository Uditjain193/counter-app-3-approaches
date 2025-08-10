import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  function handleMinus() {
    setCount((prev) => prev - 1);
  }

  function handlePlus() {
    setCount((prev) => prev + 1);
  }

  // Remove white background from body on load
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.background = "black";
    document.body.style.height = "100vh";
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        animation: "bgMove 10s infinite alternate ease-in-out",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        backgroundSize: "300% 300%",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(20px)",
          borderRadius: "20px",
          padding: "30px 50px",
          boxShadow: "0 0 25px rgba(0, 255, 255, 0.4)",
          display: "flex",
          alignItems: "center",
          gap: "30px",
        }}
      >
        <button
          onClick={handleMinus}
          style={{
            background: "linear-gradient(135deg, #ff4b4b, #ff0000)",
            border: "none",
            padding: "18px 25px",
            fontSize: "22px",
            color: "white",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 0 15px rgba(255, 0, 0, 0.6)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.15)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          −
        </button>
        <span
          style={{
            fontSize: "42px",
            fontWeight: "bold",
            padding: "15px 35px",
            borderRadius: "12px",
            background: "rgba(255, 255, 255, 0.05)",
            color: "#00ffff",
            textShadow: "0 0 15px #00ffff, 0 0 25px #00ffff",
            boxShadow: "inset 0 0 20px rgba(0, 255, 255, 0.3)",
            transition: "all 0.3s ease",
          }}
        >
          {count}
        </span>
        <button
          onClick={handlePlus}
          style={{
            background: "linear-gradient(135deg, #00ff7f, #00b359)",
            border: "none",
            padding: "18px 25px",
            fontSize: "22px",
            color: "white",
            borderRadius: "50%",
            cursor: "pointer",
            boxShadow: "0 0 15px rgba(0, 255, 127, 0.6)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.15)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          +
        </button>
      </div>
    </div>
  );
}

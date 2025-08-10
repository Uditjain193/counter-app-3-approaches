import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { decrement, increment } from "../redux/slices/counterSlice";

export default function Counter() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  useEffect(() => {
    // Remove default margin on body dynamically
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.background = "linear-gradient(135deg, #121212, #1e1e1e)";
    
    // Optional: clean up on unmount
    return () => {
      document.body.style.margin = "";
      document.body.style.padding = "";
      document.body.style.background = "";
    };
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "#c1bfa6",
          padding: "30px 50px",
          borderRadius: "20px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          minWidth: "300px",
          color: "#4a4632",
        }}
      >
        <button
          onClick={() => dispatch(decrement())}
          style={{
            padding: "12px 24px",
            fontSize: "18px",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #2f2f2f, #1b1b1b)",
            color: "#ddd",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,0.8)",
            transition: "background 0.3s ease, transform 0.2s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "linear-gradient(135deg, #454545, #2c2c2c)";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "linear-gradient(135deg, #2f2f2f, #1b1b1b)";
            e.target.style.transform = "scale(1)";
          }}
        >
          -
        </button>

        <div
          style={{
            fontSize: "32px",
            fontWeight: "600",
            minWidth: "70px",
            textAlign: "center",
            color: "#4a4632",
          }}
        >
          {count}
        </div>

        <button
          onClick={() => dispatch(increment())}
          style={{
            padding: "12px 24px",
            fontSize: "18px",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #2f2f2f, #1b1b1b)",
            color: "#ddd",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,0.8)",
            transition: "background 0.3s ease, transform 0.2s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "linear-gradient(135deg, #454545, #2c2c2c)";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "linear-gradient(135deg, #2f2f2f, #1b1b1b)";
            e.target.style.transform = "scale(1)";
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

import { useContext, useEffect } from "react";
import { GlobalContext } from "./context";

function App() {
  const { count, handleMinus, handlePlus } = useContext(GlobalContext);

  // Remove white border/margin
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.background = "linear-gradient(135deg, #1e1e2f, #121212)";
  }, []);

  const buttonStyle = {
    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
    border: "none",
    padding: "12px 24px",
    borderRadius: "12px",
    color: "#fff",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.6)", // semi-transparent black
          backdropFilter: "blur(10px)", // glassmorphism effect
          padding: "30px 50px",
          borderRadius: "20px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <button
          onClick={handleMinus}
          style={buttonStyle}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #2575fc, #6a11cb)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #6a11cb, #2575fc)")
          }
        >
          −
        </button>

        <div style={{ fontSize: "28px", fontWeight: "bold" }}>{count}</div>

        <button
          onClick={handlePlus}
          style={buttonStyle}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #2575fc, #6a11cb)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #6a11cb, #2575fc)")
          }
        >
          +
        </button>
      </div>
    </div>
  );
}

export default App;

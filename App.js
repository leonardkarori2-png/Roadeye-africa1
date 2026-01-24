import React, { useState, useEffect } from "react";

export default function App() {
  const [paid, setPaid] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (paid && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [paid, timeLeft]);

  const startAccess = () => {
    setPaid(true);
    setTimeLeft(7200); // 2 hours
  };

  return (
    <div style={{ background:"#0f172a", color:"#fff", minHeight:"100vh", padding:20 }}>
      <h1 style={{ color:"#fbbf24" }}>RoadEye Africa</h1>
      <p>See traffic before you move</p>

      {!paid ? (
        <>
          <h3>Muthaiga Interchange</h3>
          <div style={{ height:200, background:"#111827", display:"flex", alignItems:"center", justifyContent:"center" }}>
            🔒 Live view locked
          </div>
          <button onClick={startAccess} style={{ marginTop:20, padding:15, background:"#fbbf24", border:"none" }}>
            Pay KES 50 – 2 Hours
          </button>
        </>
      ) : (
        <>
          <h3>LIVE 🔴 Muthaiga</h3>
          <video controls autoPlay style={{ width:"100%" }}>
            <source src="https://YOUR_STREAM_URL.m3u8" />
          </video>
          <p>Time left: {Math.floor(timeLeft/60)} mins</p>
        </>
      )}
    </div>
  );
}

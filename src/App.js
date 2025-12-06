// src/App.js
import React, { useState } from "react";
import CounterCard from "./CounterCard";

export default function App() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => setCount(prev => prev + 1);
  const handleDecrease = () => setCount(prev => prev - 1);

  const buttonGroup = (
    <>
      <button onClick={handleIncrease} style={{ padding: "6px 10px" }}>+</button>
      <button onClick={handleDecrease} style={{ padding: "6px 10px" }}>-</button>
    </>
  );

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "24px" }}>
      <h1>Counter App</h1>

      <CounterCard
        title="My Counter"
        count={count}
        buttons={buttonGroup}
      />
    </div>
  );
}

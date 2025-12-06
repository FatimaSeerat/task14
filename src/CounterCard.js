// src/CounterCard.js
import React from "react";

function CounterCard({ title, count, buttons }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "12px",
      borderRadius: "8px",
      width: "220px",
      textAlign: "center",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
    }}>
      <h2 style={{ margin: "6px 0" }}>{title}</h2>
      <p style={{ fontSize: "24px", margin: "6px 0" }}>{count}</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
        {buttons}
      </div>
    </div>
  );
}

export default CounterCard;

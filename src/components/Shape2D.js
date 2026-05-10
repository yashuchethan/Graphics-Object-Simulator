import React, { useState } from "react";

export default function Shape2D() {
  const [shape, setShape] =
    useState("Square");

  const shapes = [
    "Square",
    "Circle",
    "Rectangle",
    "Triangle",
    "Oval",
    "Diamond",
    "Parallelogram",
    "Trapezium",
    "Pentagon",
    "Hexagon",
  ];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f2f2f2",
        textAlign: "center",
        paddingTop: "30px",
      }}
    >
      {/* Header */}

      <h1
        style={{
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        2D SHAPE VIEWER
      </h1>

      {/* Buttons */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          marginBottom: "50px",
        }}
      >
        {shapes.map((item) => (
          <button
            key={item}
            onClick={() => setShape(item)}
            style={{
              padding: "12px 20px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              background:
                shape === item
                  ? "skyblue"
                  : "white",
              fontWeight: "bold",
              boxShadow:
                "0px 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Shape Display */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Square */}

        {shape === "Square" && (
          <div
            style={{
              width: "200px",
              height: "200px",
              background: "skyblue",
            }}
          />
        )}

        {/* Circle */}

        {shape === "Circle" && (
          <div
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background: "orange",
            }}
          />
        )}

        {/* Rectangle */}

        {shape === "Rectangle" && (
          <div
            style={{
              width: "300px",
              height: "180px",
              background: "green",
            }}
          />
        )}

        {/* Triangle */}

        {shape === "Triangle" && (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft:
                "120px solid transparent",
              borderRight:
                "120px solid transparent",
              borderBottom:
                "220px solid red",
            }}
          />
        )}

        {/* Oval */}

        {shape === "Oval" && (
          <div
            style={{
              width: "280px",
              height: "180px",
              borderRadius: "50%",
              background: "purple",
            }}
          />
        )}

        {/* Diamond */}

        {shape === "Diamond" && (
          <div
            style={{
              width: "180px",
              height: "180px",
              background: "gold",
              transform: "rotate(45deg)",
            }}
          />
        )}

        {/* Parallelogram */}

        {shape === "Parallelogram" && (
          <div
            style={{
              width: "250px",
              height: "150px",
              background: "teal",
              transform: "skew(20deg)",
            }}
          />
        )}

        {/* Trapezium */}

        {shape === "Trapezium" && (
          <div
            style={{
              width: "220px",
              height: "0",
              borderBottom:
                "180px solid brown",
              borderLeft:
                "60px solid transparent",
              borderRight:
                "60px solid transparent",
            }}
          />
        )}

        {/* Pentagon */}

        {shape === "Pentagon" && (
          <div
            style={{
              width: "200px",
              height: "200px",
              background: "crimson",
              clipPath:
                "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
            }}
          />
        )}

        {/* Hexagon */}

        {shape === "Hexagon" && (
          <div
            style={{
              width: "220px",
              height: "200px",
              background: "darkorange",
              clipPath:
                "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
            }}
          />
        )}
      </div>
    </div>
  );
}
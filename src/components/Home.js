import React from "react";

export default function Home() {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",

        background:
          "linear-gradient(to right, #141e30, #243b55)",

        display: "flex",
        flexDirection: "column",

        justifyContent: "center",
        alignItems: "center",

        color: "white",
        textAlign: "center",

        overflow: "hidden",
      }}
    >
      {/* Animation CSS */}

      <style>
        {`
          @keyframes float {
            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-20px);
            }

            100% {
              transform: translateY(0px);
            }
          }

          @keyframes glow {
            0% {
              text-shadow: 0 0 10px #fff;
            }

            50% {
              text-shadow:
                0 0 20px #00ffff,
                0 0 30px #00ffff;
            }

            100% {
              text-shadow: 0 0 10px #fff;
            }
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
            }

            50% {
              transform: scale(1.08);
            }

            100% {
              transform: scale(1);
            }
          }
        `}
      </style>

      {/* Title */}

      <h1
        style={{
          fontSize: "60px",
          marginBottom: "20px",

          animation:
            "glow 2s infinite ease-in-out",

          letterSpacing: "3px",
        }}
      >
        3D OBJECT VIEWER
      </h1>

      {/* Subtitle */}

      <p
        style={{
          fontSize: "24px",
          marginBottom: "30px",
        }}
      >
        Explore Interactive 2D and 3D Shapes
      </p>

      {/* Animated Image */}

      <img
        src="https://cdn-icons-png.flaticon.com/512/3659/3659899.png"
        alt="3D Object"
        style={{
          width: "320px",
          height: "320px",

          objectFit: "contain",

          animation:
            "float 4s infinite ease-in-out",

          filter:
            "drop-shadow(0px 10px 20px rgba(0,0,0,0.5))",
        }}
      />

      {/* Animated Button */}

      <button
        style={{
          marginTop: "40px",

          padding: "15px 35px",

          border: "none",

          borderRadius: "12px",

          background: "skyblue",

          color: "black",

          fontSize: "20px",

          fontWeight: "bold",

          cursor: "pointer",

          animation:
            "pulse 2s infinite ease-in-out",

          boxShadow:
            "0px 5px 15px rgba(0,0,0,0.4)",
        }}
      >
        Explore Shapes
      </button>
    </div>
  );
}
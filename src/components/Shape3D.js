import React, {
  useRef,
  useState,
  useEffect,
} from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import { OrbitControls } from "@react-three/drei";

function ShapeObject({
  type,
  autoRotate,
  color,
}) {
  const meshRef = useRef();

  // Auto Rotation
  useFrame(() => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  // Keyboard Controls
  useEffect(() => {
    const handleKey = (e) => {
      if (!meshRef.current) return;

      switch (e.key) {
        case "ArrowLeft":
          meshRef.current.rotation.y -= 0.2;
          break;

        case "ArrowRight":
          meshRef.current.rotation.y += 0.2;
          break;

        case "ArrowUp":
          meshRef.current.rotation.x -= 0.2;
          break;

        case "ArrowDown":
          meshRef.current.rotation.x += 0.2;
          break;

        case "r":
        case "R":
          meshRef.current.rotation.x = 0;
          meshRef.current.rotation.y = 0;
          meshRef.current.rotation.z = 0;
          break;

        default:
          break;
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKey
      );
  }, []);

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
    >
      {/* Shapes */}

      {type === "Cube" && (
        <boxGeometry args={[2, 2, 2]} />
      )}

      {type === "Sphere" && (
        <sphereGeometry
          args={[1.5, 32, 32]}
        />
      )}

      {type === "Cone" && (
        <coneGeometry
          args={[1.5, 3, 32]}
        />
      )}

      {type === "Cylinder" && (
        <cylinderGeometry
          args={[1, 1, 3, 32]}
        />
      )}

      {type === "Torus" && (
        <torusGeometry
          args={[1.2, 0.4, 16, 100]}
        />
      )}

      {type === "Octahedron" && (
        <octahedronGeometry args={[1.8]} />
      )}

      {type === "Dodecahedron" && (
        <dodecahedronGeometry args={[1.5]} />
      )}

      {type === "Tetrahedron" && (
        <tetrahedronGeometry args={[1.8]} />
      )}

      {type === "Icosahedron" && (
        <icosahedronGeometry args={[1.8]} />
      )}

      {/* Material */}

      <meshStandardMaterial
        color={color}
        transparent={true}
        opacity={0.7}
        metalness={0.5}
        roughness={0}
      />
    </mesh>
  );
}

export default function Shape3D() {
  const [selectedShape, setSelectedShape] =
    useState("Cube");

  const [autoRotate, setAutoRotate] =
    useState(false);

  const [color, setColor] =
    useState("#87CEEB");

  const shapes = [
    "Cube",
    "Sphere",
    "Cone",
    "Cylinder",
    "Torus",
    "Octahedron",
    "Dodecahedron",
    "Tetrahedron",
    "Icosahedron",
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        background: "white",

        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Header */}

      <div
        style={{
          width: "100%",
          padding: "15px",
          background: "black",
          color: "white",
          textAlign: "center",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        3D OBJECT VIEWER
      </div>

      {/* Shape Buttons */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        {shapes.map((shape) => (
          <button
            key={shape}
            onClick={() =>
              setSelectedShape(shape)
            }
            style={{
              padding: "12px 20px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",

              background:
                selectedShape === shape
                  ? "skyblue"
                  : "white",

              color: "black",

              fontWeight: "bold",

              boxShadow:
                "0px 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            {shape}
          </button>
        ))}
      </div>

      {/* Rotation Button */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "15px",
        }}
      >
        <button
          onClick={() =>
            setAutoRotate(!autoRotate)
          }
          style={{
            padding: "12px 25px",
            background: "orange",
            color: "black",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          {autoRotate
            ? "Stop Rotation"
            : "Start Rotation"}
        </button>
      </div>

      {/* Color Picker */}

      <div
        style={{
          marginBottom: "10px",
        }}
      >
        <input
          type="color"
          value={color}
          onChange={(e) =>
            setColor(e.target.value)
          }
        />
      </div>

      {/* Instructions */}

      <div
        style={{
          color: "black",
          fontSize: "18px",
          marginBottom: "10px",
        }}
      >
        Arrow Keys = Rotate | Press R =
        Reset
      </div>

      {/* Canvas */}

      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 50,
        }}
        style={{
          width: "100%",
          height: "500px",
        }}
      >
        {/* Lights */}

        <ambientLight intensity={1} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <pointLight
          position={[-5, -5, -5]}
        />

        {/* Shape */}

        <ShapeObject
          type={selectedShape}
          autoRotate={autoRotate}
          color={color}
        />

        {/* Controls */}

        <OrbitControls
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./CustomBoard.css";

function CustomBoard() {

  const [shape, setShape] = useState("Classic");
  const [color, setColor] = useState("#000000");
  const [design, setDesign] = useState("Color");
  const [pattern, setPattern] = useState("None");
  const [logo, setLogo] = useState("");
  const [background, setBackground] = useState("");

  const shapes = {
    Classic: "M100 10 C145 40 175 120 175 200 C175 280 135 360 100 390 C65 360 25 280 25 200 C25 120 55 40 100 10 Z",

    Fish: "M100 10 C150 40 180 130 175 210 C175 290 150 355 135 385 L100 355 L65 385 C50 355 25 290 25 210 C20 130 50 40 100 10 Z",

    Hybrid: "M100 10 C150 40 185 130 180 210 C180 300 145 375 125 385 Q100 395 75 385 C55 375 20 300 20 210 C15 130 50 40 100 10 Z"
  };

  const colors = [
    "#000000",
    "#0B2545",
    "#DD5471",
    "#D9D9D9",
    "#FFFFFF"
  ];

  // Read an uploaded image

  function uploadImage(event, setImage) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="custom-board-page">

      <Navbar />

      <main
        className="designer-container"
        style={{
          backgroundImage: 'url("/images/custom-bg.png")'
        }}
      >

        {/* Left Side Text */}

        <div className="designer-intro">

          <h1>
            Custom Board
            <br />
            Designer
          </h1>

          <p>
            Create your own unique skimboard.
            Choose your shape, customise your design
            and make it yours.
          </p>

          <div className="designer-line"></div>

        </div>


        {/* Board Preview */}

        <div className="board-preview">

          <svg viewBox="0 0 200 400">

            <defs>

              <clipPath id="board-shape">
                <path d={shapes[shape]} />
              </clipPath>

            </defs>

            {/* Board Colour */}

            <path
              d={shapes[shape]}
              fill={color}
              stroke="#D9D9D9"
            />

            {/* Board Design */}

            <g clipPath="url(#board-shape)">

              {background && (
                <image
                  href={background}
                  width="200"
                  height="400"
                  preserveAspectRatio="xMidYMid slice"
                />
              )}

              {pattern === "Stripes" && (
                <path
                  d="M0 140 L200 60 M0 200 L200 120 M0 260 L200 180"
                  stroke="#DD5471"
                  strokeWidth="18"
                />
              )}

              {pattern === "Wave" && (
                <path
                  d="M0 220 Q50 130 100 220 T200 220 L200 400 L0 400 Z"
                  fill="#DD5471"
                />
              )}

              {/* Custom Logo */}

              {logo ? (

                <image
                  href={logo}
                  x="55"
                  y="140"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                />

              ) : (

                <text
                  x="100"
                  y="180"
                  textAnchor="middle"
                  fill={
                    color === "#FFFFFF" ||
                    color === "#D9D9D9"
                      ? "#000000"
                      : "#FFFFFF"
                  }
                  fontSize="16"
                  fontWeight="bold"
                >
                  Your Logo
                </text>

              )}

            </g>

          </svg>

        </div>


        {/* Design Settings */}

        <section className="designer-options">

          <h2>Board Shape</h2>

          <div className="shape-options">

            {Object.keys(shapes).map((item) => (

              <button
                key={item}
                className={
                  shape === item ? "shape-selected" : ""
                }
                onClick={() => setShape(item)}
              >

                <svg viewBox="0 0 200 400">
                  <path
                    d={shapes[item]}
                    fill="#0B2545"
                  />
                </svg>

                {item}

              </button>

            ))}

          </div>


          {/* Design Tabs */}

          <h2>Design</h2>

          <div className="design-tabs">

            {["Color", "Pattern", "Background"].map((item) => (

              <button
                key={item}
                className={
                  design === item ? "design-selected" : ""
                }
                onClick={() => setDesign(item)}
              >
                {item}
              </button>

            ))}

          </div>


          {/* Colour Options */}

          {design === "Color" && (

            <div className="board-colors">

              {colors.map((item) => (

                <button
                  key={item}
                  aria-label={`Select colour ${item}`}
                  style={{ backgroundColor: item }}
                  className={
                    color === item ? "color-selected" : ""
                  }
                  onClick={() => {
                    setColor(item);
                    setBackground("");
                  }}
                />

              ))}

            </div>

          )}


          {/* Pattern Options */}

          {design === "Pattern" && (

            <div className="pattern-options">

              {["None", "Stripes", "Wave"].map((item) => (

                <button
                  key={item}
                  className={
                    pattern === item ? "design-selected" : ""
                  }
                  onClick={() => setPattern(item)}
                >
                  {item}
                </button>

              ))}

            </div>

          )}


          {/* Custom Background */}

          {design === "Background" && (

            <div>

              <label className="logo-upload">

                Upload Background

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={(event) =>
                    uploadImage(event, setBackground)
                  }
                />

              </label>

              <button
                className="remove-design"
                onClick={() => setBackground("")}
              >
                Remove Background
              </button>

            </div>

          )}


          {/* Insert Logo */}

          <h2>Insert Logo</h2>

          <label className="logo-upload">

            <span className="upload-symbol">↑</span>

            {logo ? "Change Logo" : "Upload Your Logo"}

            <small>PNG or JPG</small>

            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={(event) =>
                uploadImage(event, setLogo)
              }
            />

          </label>

          {logo && (

            <button
              className="remove-design"
              onClick={() => setLogo("")}
            >
              Remove Logo
            </button>

          )}


          {/* Price and Add to Cart */}

          <div className="designer-bottom">

            <div>
              <p>Price</p>
              <h2>$350.00</h2>
            </div>

            <button
              className="designer-cart"
              onClick={() =>
                alert("Add to Cart is not connected yet.")
              }
            >
              Add to Cart
            </button>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default CustomBoard;
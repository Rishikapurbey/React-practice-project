import { useState } from 'react'


function App() {
   const [color, setColor] = useState("olive");
  return (
    <>
      <div className="main_container" style={{ backgroundColor: color }}>
      <div className="color_palette_container">
        <h4 className="palette_title">The Color Palette</h4>
        <div className="color_buttons_wrapper">
          <div
            className="color_box"
            style={{ backgroundColor: "red" }}
            onClick={() => setColor("red")}
          >
            Red
          </div>
          <div
            className="color_box"
            style={{ backgroundColor: "green" }}
            onClick={() => setColor("green")}
          >
            Green
          </div>
          <div
            className="color_box"
            style={{ backgroundColor: "blue" }}
            onClick={() => setColor("blue")}
          >
            Blue
          </div>
          <div
            className="color_box"
            style={{ backgroundColor: "purple" }}
            onClick={() => setColor("purple")}
          >
            Purple
          </div>
          <div
            className="color_box"
            style={{ backgroundColor: "orange" }}
            onClick={() => setColor("orange")}
          >
            Orange
          </div>
          <div
            className="color_box"
            style={{ backgroundColor: "black" }}
            onClick={() => setColor("black")}
          >
            Black
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default App

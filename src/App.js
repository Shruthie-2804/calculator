import React, { useState } from "react";

function SimpleCalculator() {
  const [input, setInput] = useState("");

  // handle button click
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // clear all input
  const handleClear = () => {
    setInput("");
  };

  // evaluate safely
  const handleEqual = () => {
    try {
      // safer than eval()
      // eslint-disable-next-line no-new-func
      const result = new Function("return " + input)();
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  // styles
  const buttonStyle = {
    width: "50px",
    height: "50px",
    margin: "5px",
    fontSize: "18px",
    borderRadius: "8px",
    cursor: "pointer",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple Calculator</h2>

      <input
        type="text"
        value={input}
        readOnly
        style={{
          width: "220px",
          height: "40px",
          textAlign: "right",
          marginBottom: "10px",
          fontSize: "20px",
          borderRadius: "6px",
          border: "2px solid #ccc",
          paddingRight: "8px",
        }}
      />

      <div>
        <button style={buttonStyle} onClick={() => handleClick("1")}>1</button>
        <button style={buttonStyle} onClick={() => handleClick("2")}>2</button>
        <button style={buttonStyle} onClick={() => handleClick("3")}>3</button>
        <button style={buttonStyle} onClick={() => handleClick("+")}>+</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={() => handleClick("4")}>4</button>
        <button style={buttonStyle} onClick={() => handleClick("5")}>5</button>
        <button style={buttonStyle} onClick={() => handleClick("6")}>6</button>
        <button style={buttonStyle} onClick={() => handleClick("-")}>−</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={() => handleClick("7")}>7</button>
        <button style={buttonStyle} onClick={() => handleClick("8")}>8</button>
        <button style={buttonStyle} onClick={() => handleClick("9")}>9</button>
        <button style={buttonStyle} onClick={() => handleClick("*")}>×</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={handleClear}>C</button>
        <button style={buttonStyle} onClick={() => handleClick("0")}>0</button>
        <button style={buttonStyle} onClick={handleEqual}>=</button>
        <button style={buttonStyle} onClick={() => handleClick("/")}>÷</button>
      </div>
    </div>
  );
}

export default SimpleCalculator;

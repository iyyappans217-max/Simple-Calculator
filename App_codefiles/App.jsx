import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState("");
  const [operator, setOperator] = useState("");
  const [newNumber, setNewNumber] = useState(false);

  // Number Input
  const handleNumber = (number) => {

    if (display === "Error" || newNumber) {
      setDisplay(number);
      setNewNumber(false);
    }
    else {
      setDisplay(display === "0" ? number : display + number);
    }

  };

  // Operator Input
  const handleOperator = (op) => {

    if (display === "Error") return;

    setPrevious(display);
    setOperator(op);
    setNewNumber(true);

  };

  // Calculation
  const calculate = () => {

    if (!operator || previous === "" || display === "Error") return;

    const num1 = parseFloat(previous);
    const num2 = parseFloat(display);

    let result;

    switch (operator) {

      case "+":
        result = num1 + num2;
        break;

      case "-":
        result = num1 - num2;
        break;

      case "*":
        result = num1 * num2;
        break;

      case "/":
        result = num2 !== 0 ? num1 / num2 : "Error";
        break;

      default:
        return;

    }

    setDisplay(
      result === "Error"
        ? "Error"
        : String(Number(result.toFixed(8)))
    );

    setPrevious("");
    setOperator("");
    setNewNumber(true);

  };

  // Clear All
  const clear = () => {

    setDisplay("0");
    setPrevious("");
    setOperator("");
    setNewNumber(false);

  };

  // Delete Last Number
  const deleteNumber = () => {

    if (display === "Error" || newNumber) {
      setDisplay("0");
      setNewNumber(false);
      return;
    }

    setDisplay(
      display.length > 1
        ? display.slice(0, -1)
        : "0"
    );

  };

  // Decimal Input
  const handleDecimal = () => {

    if (display === "Error") {
      setDisplay("0.");
      setNewNumber(false);
    }

    else if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    }

    else if (!display.includes(".")) {
      setDisplay(display + ".");
    }

  };

  // Physical Keyboard Support
  useEffect(() => {

    const handleKeyDown = (event) => {

      const key = event.key;

      // Number Keys (Top Row + Numpad)
      if (key >= "0" && key <= "9") {
        handleNumber(key);
      }

      // Mathematical Operators
      else if (key === "+") {
        handleOperator("+");
      }

      else if (key === "-") {
        handleOperator("-");
      }

      else if (key === "*") {
        handleOperator("*");
      }

      else if (key === "/") {
        event.preventDefault();
        handleOperator("/");
      }

      // Decimal Point
      else if (key === ".") {
        handleDecimal();
      }

      // Calculate
      else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
      }

      // Delete
      else if (key === "Backspace") {
        deleteNumber();
      }

      // Clear
      else if (key === "Escape") {
        clear();
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };

  }, [display, previous, operator, newNumber]);


  return (

    <div className="main-container">

      <div className="calculator">

        <div className="heading">
          <h2>Calculator</h2>
          <p>Simple & Smart Calculation</p>
        </div>

        {/* Calculator Display */}

        <div className="display">

          <div className="previous">
            {previous} {operator}
          </div>

          <div className="current">
            {display}
          </div>

        </div>


        {/* Calculator Buttons */}

        <div className="buttons">

          <button className="special" onClick={clear}>
            AC
          </button>

          <button className="special" onClick={deleteNumber}>
            ⌫
          </button>

          <button className="operator" onClick={() => handleOperator("/")}>
            ÷
          </button>

          <button className="operator" onClick={() => handleOperator("*")}>
            ×
          </button>


          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>

          <button className="operator" onClick={() => handleOperator("-")}>
            −
          </button>


          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>

          <button className="operator" onClick={() => handleOperator("+")}>
            +
          </button>


          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>

          <button className="equal" onClick={calculate}>
            =
          </button>


          <button className="zero" onClick={() => handleNumber("0")}>
            0
          </button>

          <button onClick={handleDecimal}>
            .
          </button>

          <button className="operator" onClick={clear}>
            C
          </button>

        </div>


        {/* Footer */}

        <div className="footer">
          <p>⚡ Designed with React.js by Iyyappan S</p>
          <p>⌨️ Keyboard Supported</p>
          
        </div>

      </div>

    </div>

  );

}

export default App;

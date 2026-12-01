# 🧮 Ex04 – Simple Calculator Using React.js

<div align="center">

### ⚡ Simple & Smart Calculator

A responsive calculator application built using **React.js**, featuring basic arithmetic operations, keyboard support, and an attractive user interface.

![React](https://img.shields.io/badge/React.js-2026-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

</div>

---

## 📅 EXPERIMENT DETAILS

|   Details |   Information |
|:---|:---|
|   **Experiment No.** |   04 |
|   **Experiment Name** |   Simple Calculator |
|   **Date** |   01/12/2026 |
|   **Name** |   IYYAPPAN S |
|   **Register Number** |   212225230108 |
|   **Technology** |   React.js |

---

## 🎯 AIM

To develop a **Simple Calculator using React.js** with a clean, attractive, and responsive user interface, supporting basic arithmetic operations and physical keyboard inputs to ensure a smooth user experience.

----

## ⚙️ ALGORITHM

### 🔹 STEP 1: Create a React Application

Create a new React application using Vite.

### 🔹 STEP 2: Open the Terminal

Execute the following commands:

```bash
npm create vite@latest simple-calculator -- --template react
cd simple-calculator
npm install
npm run dev
```

### 🔹 STEP 3: Create Calculator Component

Inside the `src/` folder, create the `App.jsx` file and define the calculator component using React.

### 🔹 STEP 4: Design the User Interface

Create the calculator interface with the following components:

- Display screen
- Number buttons (0–9)
- Arithmetic operators (+, −, ×, ÷)
- Clear button (AC)
- Delete button (⌫)
- Decimal button (.)
- Equal button (=)

### 🔹 STEP 5: Implement Calculator Functionality

Use React's `useState()` hook to manage the display, previous number, selected operator, and calculation state.

### 🔹 STEP 6: Implement Keyboard Support

Use the `useEffect()` hook and JavaScript keyboard events to enable physical keyboard and numeric keypad inputs.

### 🔹 STEP 7: Add CSS Styling

Create `App.css` and `index.css` to provide an attractive appearance using gradients, button effects, spacing, and responsive layouts.

### 🔹 STEP 8: Configure Main Application

Open `main.jsx` and import the `App` component to render the calculator inside the root HTML element.

### 🔹 STEP 9: Start the Development Server

```bash
npm run dev
```

### 🔹 STEP 10: Open in Browser

Open the local development URL:

```text
http://localhost:5173/
```

### 🔹 STEP 11: Test the Calculator

Perform different arithmetic operations using both mouse clicks and physical keyboard inputs.

### 🔹 STEP 12: Verify and Deploy

Check the application for errors, refine the interface, and prepare the project for deployment.

---

## 💻 PROGRAM

### 📁 PROJECT STRUCTURE

```text
simple-calculator/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

### 📝 SOURCE CODE DESCRIPTION

| File | Description |
|:---|:---|
| `App.jsx` | Contains calculator components and mathematical functionality. |
| `App.css` | Provides calculator styling and button designs. |
| `index.css` | Contains global CSS styling. |
| `main.jsx` | Connects the React application to the HTML document. |
| `index.html` | Provides the root HTML structure. |

---

# 💻 SOURCE CODE IMPLEMENTATION

### 1️⃣ App.jsx – Calculator Component

Contains the complete React component, calculator operations, state management, and physical keyboard support.

```jsx
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState("");
  const [operator, setOperator] = useState("");
  const [newNumber, setNewNumber] = useState(false);

  const handleNumber = (number) => {
    if (display === "Error" || newNumber) {
      setDisplay(number);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const handleOperator = (op) => {
    if (display === "Error") return;

    setPrevious(display);
    setOperator(op);
    setNewNumber(true);
  };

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

  const clear = () => {
    setDisplay("0");
    setPrevious("");
    setOperator("");
    setNewNumber(false);
  };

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

  const handleDecimal = () => {
    if (display === "Error" || newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (key >= "0" && key <= "9") {
        handleNumber(key);
      } else if (key === "+") {
        handleOperator("+");
      } else if (key === "-") {
        handleOperator("-");
      } else if (key === "*") {
        handleOperator("*");
      } else if (key === "/") {
        event.preventDefault();
        handleOperator("/");
      } else if (key === ".") {
        handleDecimal();
      } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
      } else if (key === "Backspace") {
        deleteNumber();
      } else if (key === "Escape") {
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

        <div className="display">
          <div className="previous">
            {previous} {operator}
          </div>

          <div className="current">
            {display}
          </div>
        </div>

        <div className="buttons">

          <button className="special" onClick={clear}>AC</button>
          <button className="special" onClick={deleteNumber}>⌫</button>
          <button className="operator" onClick={() => handleOperator("/")}>÷</button>
          <button className="operator" onClick={() => handleOperator("*")}>×</button>

          <button onClick={() => handleNumber("7")}>7</button>
          <button onClick={() => handleNumber("8")}>8</button>
          <button onClick={() => handleNumber("9")}>9</button>
          <button className="operator" onClick={() => handleOperator("-")}>−</button>

          <button onClick={() => handleNumber("4")}>4</button>
          <button onClick={() => handleNumber("5")}>5</button>
          <button onClick={() => handleNumber("6")}>6</button>
          <button className="operator" onClick={() => handleOperator("+")}>+</button>

          <button onClick={() => handleNumber("1")}>1</button>
          <button onClick={() => handleNumber("2")}>2</button>
          <button onClick={() => handleNumber("3")}>3</button>
          <button className="equal" onClick={calculate}>=</button>

          <button className="zero" onClick={() => handleNumber("0")}>0</button>
          <button onClick={handleDecimal}>.</button>
          <button className="operator" onClick={clear}>C</button>

        </div>

        <div className="footer">
          <p>⚡ Designed with React.js</p>
          <p>⌨️ Keyboard Supported</p>
        </div>

      </div>

    </div>
  );
}

export default App;
```

---

### 2️⃣ App.css – Calculator Styling

Provides the calculator's modern appearance using CSS gradients, glassmorphism effects, button styling, and animations.

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.main-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #141e30, #243b55);
  font-family: Arial, sans-serif;
}

.calculator {
  width: 340px;
  padding: 25px;
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(15px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.heading {
  text-align: center;
  color: white;
  margin-bottom: 20px;
}

.heading h2 {
  font-size: 27px;
  margin-bottom: 5px;
}

.heading p {
  font-size: 12px;
  color: #c5d0df;
}

.display {
  background: #101820;
  padding: 20px;
  border-radius: 15px;
  text-align: right;
  margin-bottom: 20px;
  min-height: 90px;
  overflow: hidden;
}

.previous {
  color: #9ca3af;
  font-size: 15px;
  min-height: 20px;
}

.current {
  color: white;
  font-size: 32px;
  font-weight: bold;
  overflow-wrap: anywhere;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

button {
  height: 58px;
  border: none;
  border-radius: 14px;
  font-size: 21px;
  font-weight: bold;
  background: #e8edf3;
  color: #243b55;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  transform: translateY(-3px);
  background: #ffffff;
}

button:active {
  transform: scale(0.94);
}

.special {
  background: #ffb84d;
  color: #222;
}

.operator {
  background: #61dafb;
  color: #14213d;
}

.equal {
  background: #36d399;
  color: white;
  grid-row: span 2;
  height: 128px;
}

.zero {
  grid-column: span 2;
}

.footer {
  text-align: center;
  color: #c5d0df;
  font-size: 12px;
  margin-top: 20px;
}
```

---

### 3️⃣ index.css – Global Styling

```css
body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}
```

---

### 4️⃣ main.jsx – React Entry Point

Connects the React application to the root HTML element.

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

### 5️⃣ index.html – HTML Structure

Provides the basic HTML document and the root element where React renders the calculator.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Simple Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

## ✨ FEATURES

| Feature | Description |
|:---|:---|
| 🔢 Number Input | Supports numbers from 0 to 9. |
| ➕ Addition | Performs addition operations. |
| ➖ Subtraction | Performs subtraction operations. |
| ✖️ Multiplication | Performs multiplication operations. |
| ➗ Division | Performs division operations. |
| 🔄 Clear (AC) | Resets the calculator. |
| ⌫ Delete | Removes the last entered digit. |
| 🔸 Decimal | Supports decimal number calculations. |
| ⌨️ Keyboard Support | Accepts physical keyboard and Numpad inputs. |
| 🎨 Attractive UI | Uses gradient backgrounds and modern button styling. |

---

## ⌨️ KEYBOARD SHORTCUTS

The calculator supports both standard keyboard and numeric keypad inputs.

| Keyboard Key | Function |
|:---:|:---|
| `0–9` | Enter numbers |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `.` | Decimal point |
| `Enter` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear calculator |

---

## 🧪 SAMPLE TEST CASES

| Test No. | Input | Operation | Expected Output |
|:---:|:---|:---|:---:|
| 01 | 10 + 20 | Addition | 30 |
| 02 | 50 - 25 | Subtraction | 25 |
| 03 | 8 × 5 | Multiplication | 40 |
| 04 | 100 ÷ 4 | Division | 25 |
| 05 | 12.5 + 2.5 | Decimal Addition | 15 |
| 06 | 10 ÷ 0 | Division by Zero | Error |

---

## 📸 OUTPUT

### 🖥️ Simple Calculator Interface

The application displays a modern calculator interface with:

- Dark gradient background.
- Glassmorphism calculator container.
- Attractive number and operator buttons.
- Interactive button animations.
- Clear and delete functionality.
- Physical keyboard and Numpad support.

### 🖼️ Application Screenshots

<img width="1535" height="765" alt="Calculator Output 1" src="https://github.com/user-attachments/assets/b136c3fb-7926-46cd-891b-046360170a81" />

<img width="1535" height="761" alt="Calculator Output 2" src="https://github.com/user-attachments/assets/3e6147b4-d06c-4d0d-8886-446e7d270cd1" />

---

<img width="1535" height="765" alt="Calculator Output 3" src="https://github.com/user-attachments/assets/edff84c2-bf39-4070-9347-d1f04f4b4005" />

<img width="1535" height="762" alt="Calculator Output 4" src="https://github.com/user-attachments/assets/99653d41-a0dd-40f6-a9d6-4bb14c519e6b" />

---

## 📊 RESULT

Thus, the **Simple Calculator application was successfully developed using React.js** with a modern, responsive user interface, supporting basic arithmetic operations, decimal calculations, and physical keyboard inputs.

---

<div align="center">

### 🎉 EXPERIMENT COMPLETED SUCCESSFULLY!

**Developed with ❤️ using React.js**

⚡ Learn • Build • Innovate ⚡

</div>

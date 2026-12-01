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

## 📅 Experiment Details

| Details | Information |
|:---|:---|
| **Experiment No.** | 04 |
| **Experiment Name** | Simple Calculator |
| **Date** | 01/12/2026 |
| **Name** | IYYAPPAN S |
| **Register Number** | 212225230108 |
| **Technology** | React.js |

---

## 🎯 AIM

To develop a **Simple Calculator using React.js** with a clean, attractive, and responsive user interface, supporting basic arithmetic operations and physical keyboard inputs to ensure a smooth user experience.

---

## ⚙️ ALGORITHM

### 🔹 STEP 1: Create a React Application
Create a new React application using Vite or Create React App.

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

### 📁 Project Structure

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

### 📝 Source Code Description

| File | Description |
|:---|:---|
| `App.jsx` | Contains calculator components and mathematical functionality. |
| `App.css` | Provides calculator styling and button designs. |
| `index.css` | Contains global CSS styling. |
| `main.jsx` | Connects the React application to the HTML document. |
| `index.html` | Provides the root HTML structure. |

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

> 📷 **Insert your calculator application screenshot here.**

---

## 📊 RESULT

Thus, the **Simple Calculator application was successfully developed using React.js** with a modern, responsive user interface, supporting basic arithmetic operations, decimal calculations, and physical keyboard inputs.

---

<div align="center">

### 🎉 EXPERIMENT COMPLETED SUCCESSFULLY!

**Developed with ❤️ using React.js**

⚡ Learn • Build • Innovate ⚡

</div>

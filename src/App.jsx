
import React, { useState } from "react";
import "./App.css";

function App() {
  // Counter State
  const [count, setCount] = useState(0);

  // Password State
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Increment Function
  function increment() {
    setCount(count + 1);
  }

  // Decrement Function
  function decrement() {
    setCount(count - 1);
  }

  // Reset Function
  function reset() {
    setCount(0);
  }

  // Password Validation Function
  function validatePassword() {
    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters");
    }
    else if (!/[A-Z]/.test(password)) {
      setMessage("Password must contain an uppercase letter");
    }
    else if (!/[a-z]/.test(password)) {
      setMessage("Password must contain a lowercase letter");
    }
    else if (!/[0-9]/.test(password)) {
      setMessage("Password must contain a number");
    }
    else if (!/[^A-Za-z0-9]/.test(password)) {
      setMessage("Password must contain a special character");
    }
    else {
      setMessage("Password is valid!");
    }
  }

  return (
    <div className="container">

      {/* Counter Application */}
      <h2>Counter Application</h2>

      <h3 className="count">{count}</h3>

      <p className="label">Current Count</p>

      <div className="button-group">

        <button
          className="decrement"
          onClick={decrement}
        >
          − Decrement
        </button>

        <button
          className="increment"
          onClick={increment}
        >
          + Increment
        </button>

      </div>

      <button
        className="reset"
        onClick={reset}
      >
        Reset
      </button>

      <hr />

      {/* Password Validation */}
      <h2>Password Validation</h2>

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setMessage("");
        }}
      />

      <button
        className="validate"
        onClick={validatePassword}
      >
        Validate Password
      </button>

      <p className="message">{message}</p>

    </div>
  );
}

export default App;

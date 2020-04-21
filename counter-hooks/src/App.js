import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    } 
  };

  const clear = () => {
    setCount(0);
  }

  return (
    <div className="App">
      <header className="App-header">
        Counter: {count}
        <div style={{ alignItems: 'center' }}>
          <button style={{ cursor: "pointer" }} onClick={increment}>
            +
          </button>
          <button style={{ cursor: "pointer" }} onClick={decrement}>
            -
          </button>
          <button style={{ cursor: 'pointer' }} onClick={clear}>Clear</button>
        </div>
      </header>
    </div>
  );
};

export default App;

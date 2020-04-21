import React, { useState } from "react";
import Header from './components/Header/';

// hoisting = utilizando o const e let que a função só vai existir a partir da linha que criamos a função
const App = () => {
  const [counter, setCounter] = useState(0);

  const handleCount = () => {
    setCounter(counter + 1);
  }
  

  const names = ["Yuri", " Campos"];
  const namesElements = names.map((name) => (
    <p key={name}>{name.toUpperCase()}</p>
  ));
  
  return (
    <div>
      <Header />
      {names.map((name) => {
        return <p key={name}>{name.toUpperCase()}</p>;
      })}

      {namesElements}
      <button onClick={handleCount}>{counter}</button>
    </div>
  );
};

export default App;

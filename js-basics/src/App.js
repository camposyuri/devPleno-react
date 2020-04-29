import React, { useState, useEffect } from "react";
import Header from "./components/Header/";

// callback => uma função vai ser chamada no futuro

// promise
// async - await - açucar sintatico - outra forma de enxegar uma promise
const setTimeoutPromise = (time, text) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log(text);
      resolve(text);
    }, time);
  });

const func = async () => {
  await setTimeoutPromise(2000, "Teste 1");
  await setTimeoutPromise(1000, "Teste 2");
  await setTimeoutPromise(1000, "Teste 3");
  await setTimeoutPromise(1000, "Teste 4");
  await setTimeoutPromise(1000, "Teste 5");
  return "Yuri Dev";
};

// hoisting = utilizando o const e let que a função só vai existir a partir da linha que criamos a função
const App = () => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    func().then((retorna) => {
      console.log("Terminou!", retorna);
    });
    // retorna essa promise e se ela for comprida retorna a outra
    // setTimeoutPromise(2000, "Olá 1").then(() =>
    //   setTimeoutPromise(1000, "Olá 2")
    // );
    // setTimeout(() => {
    //   console.log("Oi 1");
    //   setTimeout(() => {
    //     console.log("Oi 2");
    //   }, 1000);
    // }, 2000);
  });

  const handleCount = () => {
    setCounter(counter + 1);
  };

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

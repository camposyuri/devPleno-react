import React, { useState } from "react";
import "./App.css";
import InputMask from "react-text-mask";

const InputCEP = (props) => {
  const mask = [/\d/, /\d/, /\d/, /\d/, /\d/, "-", /\d/, /\d/, /\d/];
  return (
    <>
      <InputMask guide mask={mask} {...props} />
    </>
  );
};

const InputCPF = (props) => {
  const mask = [
    /\d/,
    /\d/,
    /\d/,
    ".",
    /\d/,
    /\d/,
    /\d/,
    ".",
    /\d/,
    /\d/,
    /\d/,
    "-",
    /\d/,
    /\d/,
  ];
  return <InputMask guide mask={mask} {...props} />;
};

// AAA-0000
const InputPlaca = (props) => {
  const mask = [/[A-Z]/, /[A-Z]/, /[A-Z]/, "-", /\d/, /\d/, /\d/, /\d/];
  return (
    <>
      <InputMask guide mask={mask} {...props} />
    </>
  );
};

function App() {
  const [cep, setCEP] = useState("");
  const [cpf, setCPF] = useState("");
  const [placa, setPlaca] = useState("");

  return (
    <div>
      <InputCEP
        placeholder="99999-999"
        onChange={(evt) => setCEP(evt.target.value)}
      />
      <br />
      CEP: {cep}
      <br />
      <InputCPF
        placeholder="999.999.999-99"
        onChange={(evt) => setCPF(evt.target.value)}
      />
      <br />
      CPF: {cpf}
      <br />
      <InputPlaca
        placeholder="AAA-9999"
        onChange={(evt) => setPlaca(evt.target.value)}
      />
      <br />
      Placa: {placa}
    </div>
  );
}

export default App;

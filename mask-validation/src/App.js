import React, { useState } from "react";
import "./App.css";
import InputMask from "react-text-mask";
import createNumberMask from "text-mask-addons/dist/createNumberMask";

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

const InputCelular = (props) => {
  const mask = [
    "(",
    /\d/,
    /\d/,
    ")",
    " ",
    /[9]/,
    /\d/,
    /\d/,
    /\d/,
    /\d/,
    "-",
    /\d/,
    /\d/,
    /\d/,
    /\d/,
  ];
  return (
    <>
      <InputMask guide mask={mask} {...props} />
    </>
  );
};

const InputBRL = (props) => {
  const mask = createNumberMask({
    prefix: "R$ ",
    suffix: "",
    thousandsSeparatorSymbol: ".",
    allowDecimal: true,
    decimalSymbol: ",",
    requireDecimal: true,
  });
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
  const [celular, setCelular] = useState("");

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
      <br />
      <InputCelular
        placeholder="(99) 99999-9999"
        onChange={(evt) => setCelular(evt.target.value)}
      />
      <br />
      Celular: {celular}
      <br />
      <InputBRL />
    </div>
  );
}

export default App;

import React, { useState } from "react";
import Header from "./Header";
import "./App.css";

const Title = (props) => {
  if (!props.title) {
    return <h1>Sem título</h1>;
  }
  return <h1>{props.title}</h1>;
};

const Input = ({ label, onChange, ...props }) => {
  const [value, setValue] = useState("");

  const onValueChange = (event) => {
    setValue(event.target.value);
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <label htmlFor="">
      {label}
      <input type="text" onChange={onValueChange} {...props} />
      {value.length} caracteres
    </label>
  );
};

const LinkGatsby = ({ to, children }) => {
  return <a href={to}>{children}</a>;
};

function App() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
  });

  const onChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <div className="App">
      <Header Link={LinkGatsby} />
      <Title title="Legal" />
      <Title />
      <pre>FORM: {JSON.stringify(form)}</pre>
      <Input
        label="Nome: "
        name="nome"
        onChange={onChange}
        style={{ background: "red" }}
      />
      <Input label="Email: " name="email" onChange={onChange} />
    </div>
  );
}

export default App;

import React, { useState, useContext } from "react";
import { AuthContext } from "./auth";

const CreateUser = () => {
  const auth = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });

  const onChange = (campo) => (e) => {
    setForm({
      ...form,
      [campo]: e.target.value,
    });
  };

  if (auth.user !== null) {
    return null;
  }

  return (
    <>
      <h3>Criar nova conta:</h3>
      {auth.createUser.createUserState.error !== "" && (
        <p>{auth.createUser.createUserState.error}</p>
      )}
      <input
        type="text"
        placeholder="Seu E-mail"
        value={form.email}
        onChange={onChange("email")}
      />
      <input
        type="password"
        placeholder="Sua Senha"
        value={form.password}
        onChange={onChange("password")}
      />
      <button
        onClick={() => {
          auth.createUser.createUser(form.email, form.password);
        }}
      >
        Criar conta
      </button>
    </>
  );
};

export default CreateUser;

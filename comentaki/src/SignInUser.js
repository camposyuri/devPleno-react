import React, { useState, useContext } from "react";
import { AuthContext } from "./auth";

const SignInUser = () => {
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
      <h3>Entrar na sua conta:</h3>
      {auth.signInUser.signInUserState.error !== "" && (
        <p>{auth.signInUser.signInUserState.error}</p>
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
          auth.signInUser.signInUser(form.email, form.password);
        }}
      >
        Entrar
      </button>
    </>
  );
};

export default SignInUser;

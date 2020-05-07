import React, { useState, useEffect } from "react";
import { Redirect } from "react-router-dom";
import { usePost } from "../../utils/rest";
import { isGenericTypeAnnotation } from "@babel/types";

const url =
  "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAVe0C71mxwxKX0traSeNEpUwa3vTzKIJE";

const Login = () => {
  const [postData, signin] = usePost(url);
  const [logado, setLogado] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  useEffect(() => {
    if (Object.keys(postData.data).length > 0) {
      localStorage.setItem("token", postData.data.idToken);
      window.location.reload();
    }
  }, [postData]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setLogado(true);
    }
  }, []);

  const login = async () => {
    await signin({
      email: email,
      password: senha,
      returnSecureToken: true
    });
  };

  const onChangeEmail = e => {
    setEmail(e.target.value);
  };

  const onChangeSenha = e => {
    setSenha(e.target.value);
  };

  if (logado) {
    return <Redirect to="/" />;
  }

  return (
    <>
      <h1>Login</h1>
      {postData.error && postData.error.length > 0 && (
        <p>E-mail ou senha inválidos.</p>
      )}
      <input
        type="text"
        value={email}
        onChange={onChangeEmail}
        placeholder="Digite seu email"
      />
      <input
        type="password"
        value={senha}
        onChange={onChangeSenha}
        placeholder="Digite sua senha"
      />
      <button onClick={login}>Login</button>
    </>
  );
};

export default Login;

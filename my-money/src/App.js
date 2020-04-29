import React from "react";
import useGet from "./hooks/useGet";
import usePost from "./hooks/usePost";
import axios from "axios";

const url = "https://mymoney-devyuri.firebaseio.com/movimentacoes/2020-04.json";

const App = () => {
  // Acessando minha api - com um hooks personalizado
  const data = useGet(url);
  const [postData, post] = usePost(url);

  const saveNew = () => {
    post({ valor: 10, descricao: "Olá" });
  };

  return (
    <div>
      <h1>MyMoney</h1>
      {data.loading && <p>Loading...</p>}
      <pre>{JSON.stringify(data)}</pre>
      <button onClick={saveNew}>Salvar</button>
      <pre>{JSON.stringify(postData)}</pre>
    </div>
  );
};

export default App;

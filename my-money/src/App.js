import React from "react";
import useGet from "./hooks/useGet";
import usePost from "./hooks/usePost";
import useDelete from "./hooks/useDelete";

const url = "https://mymoney-devyuri.firebaseio.com/movimentacoes/2020-04.json";

const App = () => {
  // Acessando minha api - com um hooks personalizado
  const data = useGet(url);
  const [postData, post] = usePost(url);
  const [deleteData, remove] = useDelete();

  const saveNew = () => {
    post({ valor: 10, descricao: "Olá" });
  };

  const doRemove = () => {
    remove(
      "https://mymoney-devyuri.firebaseio.com/movimentacoes/2020-04/-M675ajOXn4kn1s0qNmV.json"
    );
  };
  return (
    <div>
      <h1>MyMoney</h1>
      {data.loading && <p>Loading...</p>}
      <pre>{JSON.stringify(data)}</pre>
      <button onClick={saveNew}>Salvar</button>
      <pre>{JSON.stringify(postData)}</pre>
      <button onClick={doRemove}>Remover</button>
      <pre>{JSON.stringify(deleteData)}</pre>
    </div>
  );
};

export default App;

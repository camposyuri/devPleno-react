import React from "react";
import Rest from "./rest/rest";
import Header from "./components/Header/";
import Meses from "./Meses";
import AdicionarMes from "./AdicionarMes";

const baseURL = "https://mymoney-devyuri.firebaseio.com/";
// const { useGet, usePost, useDelete } = Rest(baseURL);

const App = () => {
  // Acessando minha api - com um hooks personalizado
  // const data = useGet("movimentacoes/2020-04");
  // const data = useGet("meses");
  // const [postData, post] = usePost("movimentacoes/2020-04");
  // const [deleteData, remove] = useDelete();

  const saveNew = () => {
    // post({ valor: 1205, descricao: "OTARIO" });
  };

  const doRemove = () => {
    // remove("movimentacoes/2020-04/-M675cxjSYjmd3gtzaWw");
  };
  return (
    <div>
      <Header />
      <div className="container">
        <AdicionarMes />
        <Meses />
      </div>
    </div>
  );
};

export default App;

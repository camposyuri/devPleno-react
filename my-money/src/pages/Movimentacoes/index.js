import React, { useState } from "react";
import Rest from "../../utils/rest";
import { Redirect } from "react-router-dom";

const baseURL = "https://mymoney-devyuri.firebaseio.com/";
const { useGet, usePost, useDelete, usePatch } = Rest(baseURL);

const Movimentacoes = ({ match }) => {
  const infoMes = useGet(`meses/${match.params.data}`);
  const [dataPatch, alterarMes] = usePatch(`meses/${match.params.data}`);

  const movimentacoes = useGet(`movimentacoes/${match.params.data}`);
  const [postData, salvarNovaMovimentacao] = usePost(
    `movimentacoes/${match.params.data}`
  );
  const [removerData, removerMovimentacao] = useDelete();

  //Gestão do formulário
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  const onChangeDescricao = e => {
    setDescricao(e.target.value);
  };

  const onChangeValue = e => {
    setValor(e.target.value);
  };

  const salvarMov = async () => {
    if (!isNaN(valor) && valor.search(/^[-]?\d+(\.)?\d+?$/) >= 0) {
      await salvarNovaMovimentacao({
        descricao,
        valor: parseFloat(valor)
      });
      setDescricao("");
      setValor(0);
      movimentacoes.refetch();
      setTimeout(() => {
        infoMes.refetch();
      }, 3000);
    }
  };

  const removerMov = async id => {
    await removerMovimentacao(`movimentacoes/${match.params.data}/${id}`);
    movimentacoes.refetch();
    setTimeout(() => {
      infoMes.refetch();
    }, 3000);
  };

  const alterarPrevisaoEntrada = e => {
    alterarMes({ previsao_entrada: e.target.value });
  };

  const alterarPrevisaoSaida = e => {
    alterarMes({ previsao_saida: e.target.value });
  };

  if (movimentacoes.error === "Permission denied") {
    return <Redirect to="/login" />;
  }

  return (
    <div className="container">
      <h1>Movimentações</h1>
      {!infoMes.loading && infoMes.data && (
        <div>
          <span> Previsão entrada: {infoMes.data.previsao_entrada}</span>
          <input type="text" onBlur={alterarPrevisaoEntrada} /> / Previsão
          saida: {infoMes.data.previsao_saida}{" "}
          <input type="text" onBlur={alterarPrevisaoSaida} /> <br />
          Entradas: {infoMes.data.entradas} / Saídas: {infoMes.data.saidas}{" "}
        </div>
      )}
      <table className="table">
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          {movimentacoes.data &&
            Object.keys(movimentacoes.data).map(movimentacao => {
              return (
                <tr key={movimentacao}>
                  <td>{movimentacoes.data[movimentacao].descricao}</td>
                  <td className="text-right">
                    {movimentacoes.data[movimentacao].valor}{" "}
                    <button
                      className="btn btn-danger "
                      onClick={() => removerMov(movimentacao)}
                    >
                      -
                    </button>
                  </td>
                </tr>
              );
            })}

          <tr>
            <td>
              <input
                type="text"
                value={descricao}
                onChange={onChangeDescricao}
              />
            </td>
            <td>
              <input type="text" value={valor} onChange={onChangeValue} />
              <button className="btn btn-success" onClick={salvarMov}>
                +
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Movimentacoes;

import React, { useState } from "react";
import Rest from "../../utils/rest";
import { Redirect } from "react-router-dom";

const baseURL = "https://mymoney-devyuri.firebaseio.com/";
const { useGet, usePost, useDelete, usePatch } = Rest(baseURL);

const Movimentacoes = ({ match }) => {
  const data = useGet(`movimentacoes/${match.params.data}`);
  const dataMeses = useGet(`meses/${match.params.data}`);
  const [dataPatch, patch] = usePatch();
  const [postData, salvar] = usePost(`movimentacoes/${match.params.data}`);
  const [removerData, remover] = useDelete();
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
      await salvar({
        descricao,
        valor: parseFloat(valor)
      });
      setDescricao("");
      setValor(0);
      data.refetch();
      setTimeout(() => {
        dataMeses.refetch();
      }, 3000);
    }
  };

  const removerMov = async id => {
    await remover(`movimentacoes/${match.params.data}/${id}`);
    data.refetch();
    setTimeout(() => {
      dataMeses.refetch();
    }, 3000);
  };

  const alterarPrevisaoEntrada = e => {
    patch(`meses/${match.params.data}`, { previsao_entrada: e.target.value });
  };

  const alterarPrevisaoSaida = e => {
    patch(`meses/${match.params.data}`, { previsao_saida: e.target.value });
  };

  if (data.error === "Permission denied") {
    return <Redirect to="/login" />;
  }

  return (
    <div className="container">
      <h1>Movimentações</h1>
      {!dataMeses.loading && dataMeses.data && (
        <div>
          <span> Previsão entrada: {dataMeses.data.previsao_entrada}</span>
          <input type="text" onBlur={alterarPrevisaoEntrada} /> / Previsão
          saida: {dataMeses.data.previsao_saida}{" "}
          <input type="text" onBlur={alterarPrevisaoSaida} /> <br />
          Entradas: {dataMeses.data.entradas} / Saídas: {dataMeses.data.saidas}{" "}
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
          {data.data &&
            Object.keys(data.data).map(movimentacao => {
              return (
                <tr key={movimentacao}>
                  <td>{data.data[movimentacao].descricao}</td>
                  <td className="text-right">
                    {data.data[movimentacao].valor}{" "}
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

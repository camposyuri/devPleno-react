import React, { useState } from "react";
import { Redirect } from "react-router-dom";
import { useMovimentacaoApi } from "../../api/";
import InfoMes from "./InfoMes";
import AdicionarMovimentacao from "./AdicionarMovimentacao";

const Movimentacoes = ({ match }) => {
  const {
    movimentacoes,
    salvarNovaMovimentacao,
    removerMovimentacao
  } = useMovimentacaoApi(match.params.data);

  const salvarMov = async dados => {
    await salvarNovaMovimentacao(dados);

    movimentacoes.refetch();
    setTimeout(() => {
      // infoMes.refetch();
    }, 3000);
  };

  const removerMov = async id => {
    await removerMovimentacao(`movimentacoes/${match.params.data}/${id}`);
    movimentacoes.refetch();
    setTimeout(() => {
      // infoMes.refetch();
    }, 3000);
  };

  if (movimentacoes.error === "Permission denied") {
    return <Redirect to="/login" />;
  }

  return (
    <div className="container">
      <h1>Movimentações</h1>
      <InfoMes data={match.params.data} />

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

          <AdicionarMovimentacao salvarNovaMovimentacao={salvarMov} />
        </tbody>
      </table>
    </div>
  );
};

export default Movimentacoes;

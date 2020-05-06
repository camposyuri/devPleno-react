import React, { useState } from "react";

const AdicionarMovimentacao = ({ salvarNovaMovimentacao }) => {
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
    }
  };

  return (
    <tr>
      <td>
        <input type="text" value={descricao} onChange={onChangeDescricao} />
      </td>
      <td>
        <input type="text" value={valor} onChange={onChangeValue} />
        <button className="btn btn-success" onClick={salvarMov}>
          +
        </button>
      </td>
    </tr>
  );
};

export default AdicionarMovimentacao;

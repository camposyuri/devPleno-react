import React from "react";
import useGet from './hooks/useGet';


const url = "https://mymoney-devyuri.firebaseio.com/movimentacoes/2020-04.json";

const App = () => {
  const data = useGet(url);
  const data2 = useGet("http://httpbin.org/ip");
  return (
    <div>
      <h1>MyMoney</h1>
      {data.loading && <p>Loading...</p>}
      <pre>{JSON.stringify(data)}</pre>
      <pre>{JSON.stringify(data2)}</pre>
    </div>
  );
};

export default App;

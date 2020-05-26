import React from "react";
import "./App.css";

const Title = (props) => {
  if (!props.title) {
    return <h1>Sem título</h1>;
  }
  return <h1>{props.title}</h1>;
};

function App() {
  return (
    <div className="App">
      <Title title="Legal" />
      <Title />
    </div>
  );
}

export default App;

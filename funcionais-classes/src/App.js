import React, { useState } from "react";

class App2 extends React.Component {
  constructor(props) {
    super(props);
    this.increment = this.increment.bind(this);
  }
  state = {
    contador: 1
  }

  increment() {
    this.setState({ contador: this.state.contador + 1 });
  };

  render() {
    return (
      <div>
        <h1>Contador (app2 class): {this.state.contador}</h1>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

const App1 = () => {
  const [contador, setContador] = useState(1);

  const increment = () => {
   setContador(contador * 3);
  };

  return (
    <>
      <h1>Contador (app1 hooks): {contador}</h1>
      <button onClick={increment}>Increment</button>
    </>
  );
};

const App = () => {
  return (
    <div className="App">
      <App1 />
      <App2 />
    </div>
  );
};

export default App;

import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Header from "./components/Header/";
import Home from "./pages/Home";
import Movimentacoes from "./pages/Movimentacoes";
import Login from "./pages/Login";

const App = () => {
  return (
    <Router>
      <div>
        <Header />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/movimentacoes/:data" component={Movimentacoes} />
          <Route path="/login" component={Login} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;

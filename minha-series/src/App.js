import React from "react";
import Header from "./components/Header/";
import Home from "./components/Home/";
import Generos from "./components/Generos/";
import NovoGenero from "./components/NovoGenero/";
import EditarGenero from "./components/EditarGenero/";
import Series from "./components/Series/";
import NovaSerie from "./components/NovaSerie";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import InfoSerie from "./components/InfoSerie";

const App = () => {

  return (
    <>
      <Router>
        <Header />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/generos" exact component={Generos} />
          <Route path="/generos/novo" exact component={NovoGenero} />
          <Route path="/generos/:id" exact component={EditarGenero} />
          <Route path="/series" exact component={Series} />
          <Route path="/series/novo" exact component={NovaSerie} />
          <Route path="/series/:id" exact component={InfoSerie} />
        </Switch>
      </Router>
    </>
  );
};

export default App;

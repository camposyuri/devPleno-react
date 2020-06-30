import React, { Component } from "react";

import Header from "./components/Header";
import AnuncioHome from "./components/AnuncioHome";
import LinkCategoria from "./components/LinkCategoria";
import Footer from "./components/Footer";

import base from "./base";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      categorias: [],
      anuncios: [],
    };

    base.bindToState("categorias", {
      context: this,
      state: "categorias",
    });

    base.bindToState("anuncios", {
      context: this,
      state: "anuncios",
      queries: {
        limitToLast: 3,
      },
    });
  }

  render() {
    let index = 0;
    return (
      <>
        <Header />
        <div className="container">
          <h3>Últimos Anúncios</h3>
          <div className="row">
            {this.state.anuncios.map((anuncio, indice) => {
              return <AnuncioHome key={indice} anuncio={anuncio} />;
            })}
          </div>

          <h3>Categorias</h3>
          <div className="row">
            {this.state.categorias.map((cat, indice) => {
              return [
                <LinkCategoria categoria={cat} key={indice} />,
                ++index % 4 === 0 && (
                  <div key={"c" + indice} className="w-100"></div>
                ),
              ];
            })}
          </div>
        </div>
        <Footer />
      </>
    );
  }
}

export default App;

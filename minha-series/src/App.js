import React, { useState, useEffect } from 'react';
import Header from './components/Header/';
import Home from './components/Home/';
import Generos from './components/Generos/';
import NovoGenero from './components/NovoGenero/';
import EditarGenero from './components/EditarGenero/';
import axios from 'axios';
import { BrowserRouter as Router, Route } from 'react-router-dom';

const App = () => {
  // const [data, setData] = useState({});

  // useEffect(() => {
  //   axios.get('/api').then(res => {
  //     setData(res.data);
  //   });
  // }, []);

  return (
    <>
      <Router>
        <Header />
        <Route path='/' exact component={Home} />
        <Route path='/generos/novo' component={NovoGenero} />
        <Route path='/generos/:id' component={EditarGenero} />
        <Route path='/generos' exact component={Generos} />
      </Router>
    </>
  );
}

export default App;

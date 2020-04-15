import React from 'react';

// import { Container } from './styles';

const MostrarVoltas = (props) => {
  return (
    <>
      <p className='voltas'>
        <span className='numVoltas'>{props.voltas}</span>
        <br />
        Voltas
      </p>
    </>
  );
}

export default MostrarVoltas;
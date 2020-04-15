import React, { useState, useEffect } from 'react';
import MostrarVoltas from './components/MostrarVoltas/';
import MostrarTempo from './components/MostrarTempo/';
import Button from './components/Button/';
import './assets/styles.css';

const App = () => {
  const [numVoltas, setNumVoltas] = useState(0);
  const [running, setRunning] = useState(false);
  const [tempo, setTempo] = useState(0);

  // Ligar e desligar o timer
  useEffect(() => {
    let timer = null;
    if (running) { // Vai executar quando o meu running tiver o valor TRUE / RODANDO
      timer = setInterval(() => {
        setTempo(old => old + 1) // Valor de tempo vai ser o valor anterior mais 1
      }, 1000);
    }
    // tirando a minha inicialiazação do meu useEffect vou limpar o meu timer
    return () => {
      if (timer) { // truthy valor que é convertido para verdadeiro
        clearInterval(timer);
      }
    }

  }, [running]);

  const toggleRunning = () => {
    // Mudando o valor do State para TRUE ou FALSE
    setRunning(!running);
  }

  // Botão de + 
  const increment = () => {
    setNumVoltas(numVoltas + 1);
  }

  // Botão de -
  const decrement = () => {
    if (numVoltas > 0) {
      setNumVoltas(numVoltas - 1);
    }
  }

  // Função para zerar o meu cronometro
  const reset = () => {
    setNumVoltas(0);
    setTempo(0)
  }

  return (
    <div>
      <MostrarVoltas voltas={numVoltas} />
      <Button className='bigger' text={'+'} onClick={increment} />
      <Button className='bigger' text={'-'} onClick={decrement} />
      {/* Só vai mostrar meu tempo se meu número de voltas for maior que 0*/}
      {numVoltas > 0 &&
        <MostrarTempo tempo={Math.round(tempo / numVoltas)} />
      }
      <Button text={running ? 'Pausar' : 'Iniciar'} onClick={toggleRunning} />
      <Button text={'Reiniciar'} onClick={reset} />
    </div>
  );
}

export default App;

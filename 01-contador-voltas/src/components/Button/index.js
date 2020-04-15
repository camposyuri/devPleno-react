import React from 'react';

// import { Container } from './styles';

const Button = (props) => {
  return (
    <>
      <button {...props}>
        {props.text}
      </button>
    </>
  );
}

export default Button;
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorker from './serviceWorker';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();

const a = 'Yuri';
const str = `Olá ${a}`;
console.log(str);

const obj = {
  name: 'Yuri',
  lastName: 'Campos',
  address: {
    city: 'Fortaleza',
  }
}

const n = 'name';
console.log(obj[n], obj.lastName);

const keys = Object.keys(obj);
console.log(keys);
// high order functions = São functions que recebem outras functions
keys.forEach((item) => {
  console.log(obj[item]);
});

const modfKey = keys.map((item) => {
  return obj[item];
});
console.log(modfKey)


const arr = [1, 2, 3];
console.log(arr[0]);

// destructing assignament

const [i1, i2] = keys;
console.log('keys', keys);
console.log(i1, i2);

const getName = ({ name }) => {
  return name;
}

console.log('>>', getName(obj));
const config = {
  apiKey: "AIzaSyAGCKP9MFKWRvIQhT-cQxUC5SKYYXNKVJA",
  authDomain: "mercadodev-5cca6.firebaseapp.com",
  databaseURL: "https://mercadodev-5cca6.firebaseio.com",
  projectId: "mercadodev-5cca6",
  storageBucket: "mercadodev-5cca6.appspot.com",
  messagingSenderId: "775128325919",
  appId: "1:775128325919:web:443d92b2fac3a7a04a5a2a",
};

const Rebase = require("re-base");
const firebase = require("firebase/app");
require("firebase/database");

const app = firebase.initializeApp(config);
const base = Rebase.createClass(app.database());

export default base;

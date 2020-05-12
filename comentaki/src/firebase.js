import firebase from "firebase/app";
import "firebase/database";
import "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCO9ArcoIWie9NegI2fFt3MkBalA_tvS90",
  authDomain: "comentaki-ap.firebaseapp.com",
  databaseURL: "https://comentaki-ap.firebaseio.com",
  projectId: "comentaki-ap",
  storageBucket: "comentaki-ap.appspot.com",
  messagingSenderId: "233854059270",
  appId: "1:233854059270:web:760758df202a1f7ccbd487",
};

firebase.initializeApp(firebaseConfig);

export default firebase;

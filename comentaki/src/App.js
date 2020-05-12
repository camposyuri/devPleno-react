import React, { useState, useEffect } from "react";
import firebase from "./firebase";

const Comments = () => {
  const [data, setData] = useState({});

  // Trazer os dados do firebase e limpando a conection com o firebase
  useEffect(() => {
    const ref = firebase.database().ref("test");
    ref.on("value", (snapshot) => {
      setData(snapshot.val());
    });
    return () => {
      ref.off();
    };
  }, []);

  return <pre>{JSON.stringify(data)}</pre>;
};

const App = () => {
  const [toggle, setToggle] = useState(true);

  return (
    <>
      {toggle && <Comments />}
      <button onClick={() => setToggle(!toggle)}>Toggle</button>
    </>
  );
};

export default App;

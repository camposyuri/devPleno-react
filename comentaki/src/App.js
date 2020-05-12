import React, { useState, useEffect } from "react";
import firebase from "./firebase";

const useDatabase = (endpoint) => {
  const [data, setData] = useState({});

  // Trazer os dados do firebase e limpando a conection com o firebase
  useEffect(() => {
    const ref = firebase.database().ref(endpoint);
    ref.on("value", (snapshot) => {
      setData(snapshot.val());
    });
    return () => {
      ref.off();
    };
  }, [endpoint]);
  return data;
};

const Comments = ({ toggle }) => {
  const endpoint = toggle ? "test" : "test/a";
  const data = useDatabase(endpoint);
  return (
    <>
      <pre>{JSON.stringify(data)}</pre>
    </>
  );
};

const A = () => {
  const data = useDatabase("test/b");
  return <pre>{JSON.stringify(data)}</pre>;
};

const App = () => {
  const [toggle, setToggle] = useState(true);

  return (
    <>
      <Comments toggle={toggle} />
      <A />
      <button onClick={() => setToggle(!toggle)}>Toggle</button>
    </>
  );
};

export default App;

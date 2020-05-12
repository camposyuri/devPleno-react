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

const useDatabasePush = (endpoint) => {
  const [status, setStatus] = useState("");

  const save = (data) => {
    const ref = firebase.database().ref(endpoint);
    ref.push(data, (err) => {
      if (err) {
        setStatus("ERROR");
      } else {
        setStatus("SUCCESS");
      }
    });
  };
  return [status, save];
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
  const [status, save] = useDatabasePush("test");

  return (
    <>
      Status: {status}
      <Comments toggle={toggle} />
      <A />
      <button
        onClick={() => {
          setToggle(!toggle);
          save({ valor: 1, b: 2 });
        }}
      >
        Toggle
      </button>
    </>
  );
};

export default App;

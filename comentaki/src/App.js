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

const Comment = ({ comment }) => {
  return (
    <div>
      {comment.content} por: {comment.user.name}
    </div>
  );
};

const Comments = () => {
  const data = useDatabase("comments");
  if (!data) {
    return <p>Nenhum comentário enviado até um momento.</p>;
  }
  // Retornando meus id
  const ids = Object.keys(data);
  if (ids.length === 0) {
    return <p>Carregando...</p>;
  }
  return ids.map((id) => {
    return <Comment key={id} comment={data[id]} />;
  });
};

const App = () => {
  const [, save] = useDatabasePush("comments");

  return (
    <>
      <Comments />
      <button
        onClick={() => {
          save({
            content: "Olá aqui é meu comentário",
            user: {
              id: "1",
              name: "Yuri",
            },
          });
        }}
      >
        Toggle
      </button>
    </>
  );
};

export default App;

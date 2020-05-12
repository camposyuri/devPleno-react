import React, { useState, useEffect } from "react";
import firebase from "./firebase";

/*
firebase
  .auth()
  .createUserWithEmailAndPassword("yurinapoleao@devyuri.com", "abc123")
  .then((user) => {
    user.displayName = "Yuri Campos";
    firebase.auth().updateCurrentUser(user);
  });
*/

firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    console.log(user.displayName);
    user.updateProfile({ displayName: "Yuri Campos" });
  }
});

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

const Time = ({ timestamp }) => {
  const date = new Date(timestamp);
  const hours = date.getHours();
  const minutes = "0" + date.getMinutes();
  const seconds = "0" + date.getSeconds();
  const day = "0" + (date.getDay() + 1);
  const month = "0" + (date.getMonth() + 1);
  const year = date.getFullYear();

  return `${day.substr(-2)}/${month.substr(
    -2
  )}/${year} ${hours}:${minutes.substr(-2)}:${seconds.substr(-2)}`;
};
const Comment = ({ comment }) => {
  return (
    <div>
      {comment.content} por: {comment.user.name} em:{" "}
      <Time timestamp={comment.createdAt} />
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

const NewComment = (props) => {
  const [, save] = useDatabasePush("comments");
  const [comment, setComment] = useState("");

  const createCommet = () => {
    if (comment !== "") {
      save({
        content: comment,
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        user: {
          id: "1",
          name: "Yuri",
        },
      });
      setComment("");
    }
  };

  return (
    <>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>
      <button onClick={createCommet}>Comentar</button>
    </>
  );
};

const App = () => {
  return (
    <>
      <NewComment />
      <Comments />
    </>
  );
};

export default App;

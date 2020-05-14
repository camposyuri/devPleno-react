import React, { useState, useContext } from "react";
import { useDatabasePush } from "./database";
import firebase from "./firebase";
import { AuthContext } from "./auth";

const NewComment = () => {
  const [, save] = useDatabasePush("comments");
  const [comment, setComment] = useState("");

  const auth = useContext(AuthContext);
  console.log(auth);

  if (auth.user === null) {
    return null;
  }
  console.log(auth.user);

  const { displayName } = auth.user;
  const [alternativeDisplayName] = auth.user.email.split("@");
  const createCommet = () => {
    if (comment !== "") {
      save({
        content: comment,
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        user: {
          id: auth.user.uid,
          name: displayName || alternativeDisplayName,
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
      <br />
      <button onClick={createCommet}>Comentar</button>
    </>
  );
};

export default NewComment;

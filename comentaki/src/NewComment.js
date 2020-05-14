import React, { useState } from "react";
import { useDatabasePush } from "./database";
import firebase from "./firebase";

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

export default NewComment;

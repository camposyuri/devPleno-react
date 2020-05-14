import React from "react";
import NewComment from "./NewComment";
import Comments from "./Comments";

/*
firebase
  .auth()
  .createUserWithEmailAndPassword("yurinapoleao@devyuri.com", "abc123")
  .then((user) => {
    user.displayName = "Yuri Campos";
    firebase.auth().updateCurrentUser(user);
  });


firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    console.log(user.displayName);
    user.updateProfile({ displayName: "Yuri Campos" });
  }
});

*/

const App = () => {
  return (
    <>
      <NewComment />
      <Comments />
    </>
  );
};

export default App;

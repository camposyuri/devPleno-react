import React from "react";
import NewComment from "./NewComment";
import Comments from "./Comments";
import { AuthProvider } from "./auth";
import CreateUser from "./CreateUser";

const App = () => {
  return (
    <>
      <AuthProvider>
        <NewComment />
        <Comments />
        <CreateUser />
      </AuthProvider>
    </>
  );
};

export default App;

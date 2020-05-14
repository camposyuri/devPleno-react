import React from "react";
import NewComment from "./NewComment";
import Comments from "./Comments";
import CreateUser from "./CreateUser";
import UserInfo from "./UserInfo";
import { AuthProvider } from "./auth";
import SignInUser from "./SignInUser";

const App = () => {
  return (
    <>
      <AuthProvider>
        <NewComment />
        <Comments />
        <CreateUser />
        <UserInfo />
        <SignInUser />
      </AuthProvider>
    </>
  );
};

export default App;

import React from "react";
// import { Link } from "react-router-dom";

const Header = ({ Link }) => {
  return (
    <>
      <ul>
        <li>
          <Link to="/">Link 1</Link>
        </li>
        <li>
          <Link to="/2">Link 2</Link>
        </li>
      </ul>
    </>
  );
};

export default Header;

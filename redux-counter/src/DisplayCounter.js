import React from "react";
import { connect } from "react-redux";

const DisplayCounter = ({ count }) => {
  return (
    <di>
      <p>O contador está em {count}</p>
    </di>
  );
};

const mapStateToProps = (state) => {
  return {
    count: state.count,
  };
};

export default connect(mapStateToProps)(DisplayCounter);

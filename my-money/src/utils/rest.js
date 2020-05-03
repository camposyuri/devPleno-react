import { useReducer, useEffect } from "react";
import axios from "axios";

const INITIAL_STATE = {
  loading: false,
  data: {}
};

// Função pura
const reducer = (state, action) => {
  // Manipular meu estado
  if (action.type === "REQUEST") {
    return {
      ...state,
      loading: true
    };
  } else if (action.type === "SUCCESS") {
    return {
      ...state,
      loading: false,
      data: action.data
    };
  }
  return state;
};

const init = baseURL => {
  // Listando minha API
  const useGet = resource => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    useEffect(() => {
      dispatch({ type: "REQUEST" });
      axios.get(baseURL + resource + ".json").then(res => {
        dispatch({ type: "SUCCESS", data: res.data });
      });
    }, [resource]);
    return data;
  };

  // Cadastrando um novo registro na minha API
  const usePost = resource => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    const post = data => {
      dispatch({ type: "REQUEST" });
      axios.post(baseURL + resource + ".json", data).then(res => {
        dispatch({ type: "SUCCESS", data: res.data });
      });
    };

    return [data, post];
  };

  // Deletando um registro da minha API
  const useDelete = () => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    const remove = resource => {
      dispatch({ type: "REQUEST" });
      axios.delete(baseURL + resource + ".json").then(() => {
        dispatch({ type: "SUCCESS" });
      });
    };

    return [data, remove];
  };

  //Retorne do INIT
  return {
    useGet,
    usePost,
    useDelete
  };
};

export default init;

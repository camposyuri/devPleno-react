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
    const carregar = async () => {
      dispatch({ type: "REQUEST" });
      const res = await axios.get(baseURL + resource + ".json");
      dispatch({ type: "SUCCESS", data: res.data });
    };
    useEffect(() => {
      carregar();
    }, [resource]);

    return {
      ...data,
      refetch: carregar
    };
  };

  // Cadastrando um novo registro na minha API
  const usePost = resource => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    const post = async data => {
      dispatch({ type: "REQUEST" });
      const res = await axios.post(baseURL + resource + ".json", data);
      dispatch({ type: "SUCCESS", data: res.data });
    };

    return [data, post];
  };

  // Deletando um registro da minha API
  const useDelete = () => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    const remove = async resource => {
      dispatch({ type: "REQUEST" });
      await axios.delete(baseURL + resource + ".json");
      dispatch({ type: "SUCCESS" });
    };

    return [data, remove];
  };

  const usePatch = () => {
    const [data, dispatch] = useReducer(reducer, INITIAL_STATE);

    const patch = async (resource, data) => {
      dispatch({ type: "REQUEST" });
      await axios.patch(baseURL + resource + ".json", data);
      dispatch({ type: "SUCCESS" });
    };

    return [data, patch];
  };

  //Retorne do INIT
  return {
    useGet,
    usePost,
    useDelete,
    usePatch
  };
};

export default init;

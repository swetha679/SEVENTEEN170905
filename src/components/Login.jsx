import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

function Login() {
  const { state, dispatch } = useContext(AuthContext);

  const handleLogin = () => {
    dispatch({ type: "LOGIN", payload: "Chatty" });
  };

  // Hide button if already logged in
  if (state.isLoggedIn) return null;

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default Login;
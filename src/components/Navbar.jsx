import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

function Navbar() {
  const { state } = useContext(AuthContext);

  return (
    <div>
      {state.isLoggedIn
        ? <h3>Welcome, {state.user.name}</h3>
        : <h3>Please Login</h3>}
    </div>
  );
}

export default Navbar;
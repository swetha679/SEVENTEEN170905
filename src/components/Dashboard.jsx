import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { state, dispatch } = useContext(AuthContext);

  if (!state.isLoggedIn) {
    return null;
  }

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={() => dispatch({ type: "LOGOUT" })}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
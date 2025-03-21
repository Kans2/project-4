import React from "react";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>Chat App</h2>
      <div className="nav-links">
      
        <button onClick={() => localStorage.clear() || window.location.reload()}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;

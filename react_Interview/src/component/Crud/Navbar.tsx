import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <h2 className="text-lg font-bold">Employee Management</h2>
      <div>
        {/* <Link to="/add-employee">
          <button className="cursor-pointer hover:text-blue-400 font-semibold text-white px-4 py-2 rounded">
            Add Employee
          </button>
        </Link> */}
        <Link to="/">
          <button className="cursor-pointer hover:text-blue-400 font-semibold text-white px-4 py-2 rounded">
            Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;

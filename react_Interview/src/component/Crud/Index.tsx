// Index.tsx
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import EmployeeList from "./EmployeeList";
import { ToastProvider } from "../../CustomComponent/Toast-context"; // ✅ same path everywhere

const Index = () => {
  return (
    // ✅ ToastProvider should be at the top of everything
    <ToastProvider>
      <BrowserRouter>
        <div>
          <Navbar /> {/* ✅ Now Navbar is also inside ToastProvider */}
        </div>

        <Routes>
          <Route path="/" element={<EmployeeList />} />
          {/* <Route path="/add-employee" element={<AddEmployee />} /> */}
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
};

export default Index;

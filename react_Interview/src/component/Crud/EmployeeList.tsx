import React, { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
// import { FaRegEye } from "react-icons/fa";
import { AddEmployee } from "./AddEmployee";
import Modal from "../../CustomComponent/Modal";
import { useToast } from "../../CustomComponent/Toast-context";
import Pagination from "../pagination/Paination";
type EmployeeType = {
  id: number;
  name: string;
  EmployeeId: string;
  dob: string;
  Gender: string;
  ContactNumber: string;
  Email: string;
  Department: string;
  Designation: string;
  doj: string;
  Address: string;
};
const EmployeeList = () => {
  const [toggle, setToggle] = React.useState<boolean>(false);
  const [employees, setEmployees] = React.useState<EmployeeType[]>([]);
  const [EditEmployee, setEditEmployee] = React.useState<EmployeeType | null>(
    null
  );
  const { addToast } = useToast();
  const [editId, setEditId] = React.useState<number | null>(null);
  const [open, setOpen] = React.useState(false);

  const totalRecords = employees.length; // total employees from API
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalRecords / pageSize);

  const handleSaveEmployee = (newEmployee: EmployeeType) => {
    console.log("New Employee Data:", newEmployee);
    if (editId) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === editId ? newEmployee : emp))
      );
      setEditId(null);
      setEditEmployee(null);
    } else {
      setEmployees((prev) => [...prev, newEmployee]);
    }
    setToggle(false);
    addToast("Employee added successfully ✅", "success");
  };

  const handleClickEdit = (id: number) => {
    console.log("Edit employee with ID:", id);
    setEditId(id);
    const employeeToEdit = employees.find((emp) => emp.id === id);
    setEditEmployee(employeeToEdit || null);
    if (employeeToEdit) {
      console.log("Employee Data:", employeeToEdit);
      setToggle(true);
    }
  };
  const handleClickDelete = () => {
    const deleterEmployee = employees.filter((emp) => emp.id !== editId);
    setEmployees(deleterEmployee);
    setOpen(false);
    setEditId(null);
    setEditEmployee(null);
    addToast("Employee deleted successfully ✅", "success");
    console.log("Delete employee with ID:", editId);
  };
  const deleteModal = () => {
    return (
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Delete Confirmation"
        size="md"
        footer={
          <>
            <button
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              No
            </button>
            <button
              onClick={() => handleClickDelete()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Yes
            </button>
          </>
        }
      >
        <p className="text-gray-700">
          Are you sure you want to delete this employee?
        </p>
      </Modal>
    );
  };
  const handleCancle = () => {
    setToggle(false);
    setEditEmployee(null);
    setEditId(null);
  };
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

// only show the employees for the current page
const paginatedEmployees = employees.slice(startIndex, endIndex);
  return (
    <div className="border border-blue-200 m-10 max-w-7xl mx-auto rounded-md shadow-md p-5 bg-white">
      {deleteModal()}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-700 mb-4 ">
          {toggle ? "Add Employee" : "Employee List"}
        </h2>
        <button
          onClick={() => setToggle(!toggle)}
          className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        >
          {toggle ? "Employee List" : "Add Employee"}
        </button>
      </div>
      {toggle ? (
        <AddEmployee
          EditEmployee={EditEmployee}
          editId={editId}
          onButtonClick={handleSaveEmployee}
          setToggle={handleCancle}
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="table-auto w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-blue-100 text-left">
              <tr>
                <th className="border border-gray-300 px-4 py-2">ID</th>
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Department</th>
                <th className="border border-gray-300 px-4 py-2">
                  Date Of Birth
                </th>
                <th className="border border-gray-300 px-4 py-2">Gender</th>
                <th className="border border-gray-300 px-4 py-2">Contact</th>
                <th className="border border-gray-300 px-4 py-2">Email</th>
                <th className="border border-gray-300 px-4 py-2">
                  Designation
                </th>
                <th className="border border-gray-300 px-4 py-2">
                  Date Of Joining
                </th>
                <th className="border border-gray-300 px-4 py-2">Address</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-blue-50">
                  <td className="border border-gray-300 px-4 py-2">{emp.id}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.Department}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.dob}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.Gender}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.ContactNumber}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.Email}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.Designation}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.doj}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {emp.Address}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex items-center gap-4 text-lg cursor-pointer text-blue-500">
                      <FaRegEdit onClick={() => handleClickEdit(emp.id)} />{" "}
                      <MdDelete
                        onClick={() => {
                          setOpen(true);
                          setEditId(emp.id);
                        }}
                      />
                      {/* <FaRegEye /> */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  );
};

export default EmployeeList;

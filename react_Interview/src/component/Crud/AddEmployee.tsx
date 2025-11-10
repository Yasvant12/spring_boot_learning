import React, { useEffect, useState } from "react";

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
type FormElementEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
>;
interface AddEmployeeProps{
  onButtonClick: (newEmployee: EmployeeType) => void;
  EditEmployee?: EmployeeType | null;
  editId?: number | null;
  setToggle: ( value: boolean) => void;
}
export const AddEmployee = ({ onButtonClick, EditEmployee, editId, setToggle }: AddEmployeeProps) => {
    const [employee, setEmployee] = useState<EmployeeType>({
        id: Math.floor(Math.random() * 1000),
        name: "",
        EmployeeId:"",
        dob:"",
        Gender:"",
        ContactNumber:"",
        Email:"",
        Department:"",
        Designation:"",
        doj:"",
        Address:""
    })
    const handleChange=(e:FormElementEvent)=>{
      const {name,value}=e.target
      setEmployee((prev)=>({...prev,[name]:value}))
    }
    function handleSubmit(){
          // e.preventDefault ()
          onButtonClick(employee)
          console.log(employee)
    }
    useEffect(()=>{
      if(EditEmployee){
        setEmployee(EditEmployee)
      }
    },[EditEmployee])
  return (
    <div className="grid grid-cols-3 gap-4  border border-blue-200 m-10 max-w-6xl mx-auto rounded-md shadow-md p-5 outline-0">
      <div>
        <label htmlFor="name">Name</label>
         {/* onChange={(e) =>
    setEmployee((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    })) */}
        <input value={employee.name} onChange={handleChange} placeholder="Please Enter your name" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="name" name="name" />
      </div>
      <div>
        <label htmlFor="EmployeeId">EmployeeId</label>
        <input value={employee.EmployeeId} onChange={handleChange} placeholder="Please Enter your EmployeeId" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="EmployeeId" name="EmployeeId" />
      </div>
      <div>
        <label htmlFor="dob">Date Of Birth</label>
        <input value={employee.dob} onChange={handleChange} placeholder="Dob" className="border border-gray-300 p-2 rounded-md w-full" type="date" id="dob" name="dob" />
      </div>
      <div>
        <label htmlFor="Gender">Gender</label>
        <select value={employee.Gender} onChange={handleChange} name="Gender" id="Gender" className="border border-gray-300 p-2 rounded-md w-full">
            <option value="male">male</option>
            <option value="female">female</option>
        </select>
      </div>
      <div>
        <label htmlFor="ContactNumber">Contact Number</label>
        <input value={employee.ContactNumber} onChange={handleChange} placeholder="Please Enter your Contact Number" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="ContactNumber" name="ContactNumber" />
      </div>
      <div>
        <label htmlFor="Email">Email Address</label>
        <input value={employee.Email} onChange={handleChange} placeholder="Please Enter your Email Address" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="Email" name="Email" />
      </div>
      <div>
        <label htmlFor="Department">Department</label>
        <input value={employee.Department} onChange={handleChange} placeholder="Please Enter your Department" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="Department" name="Department" />
      </div>
      <div>
        <label htmlFor="Designation">Designation/Job Title</label>
        <input value={employee.Designation} onChange={handleChange} placeholder="Please Enter your Designation/Job Title" className="border border-gray-300 p-2 rounded-md w-full" type="text" id="Designation" name="Designation" />
      </div>
      <div>
        <label htmlFor="doj">Date of Joining</label>
        <input value={employee.doj} onChange={handleChange} placeholder="Please Enter your Date of Joining" className="border border-gray-300 p-2 rounded-md w-full" type="date" id="doj" name="doj" />
      </div>
      <div>
        <label htmlFor="Address">Address</label>
        <textarea value={employee.Address} onChange={handleChange} placeholder="Please Enter your Address" rows={3} className="border border-gray-300 p-2 rounded-md w-full" id="Address" name="Address" />
      </div>
      <div className="col-span-2 flex justify-end gap-4 items-center">
         <button onClick={() => setToggle(false)} className="px-6 cursor-pointer py-2 bg-red-500  hover:bg-red-700  transition duration-300 text-white rounded-md">Cancel</button>
       <button className="px-6 cursor-pointer py-2 bg-amber-500 hover:bg-amber-700 transition duration-300 text-white rounded-md">Reset</button>
       <button onClick={handleSubmit} className="px-6 cursor-pointer py-2 bg-blue-500 hover:bg-blue-700 transition duration-300 text-white rounded-md">{editId ? "Update" : "Submit"}</button>
      </div>
    </div>
  );
};

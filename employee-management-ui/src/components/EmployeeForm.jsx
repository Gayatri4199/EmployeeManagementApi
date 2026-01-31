import React, { useEffect, useState } from "react";
import api from "../services/api";

function EmployeeForm({ selectedEmployee, refresh }) {
  const [employee, setEmployee] = useState({
    fullName: "",
    email: "",
    departmentId: "",
    salary: "",
    joinDate: ""
  });

  useEffect(() => {
    if (selectedEmployee) setEmployee(selectedEmployee);
  }, [selectedEmployee]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    if (employee.employeeId) {
      await api.put(`/employee/${employee.employeeId}`, employee);
    } else {
      await api.post("/employee", employee);
    }

    setEmployee({
      fullName: "",
      email: "",
      departmentId: "",
      salary: "",
      joinDate: ""
    });

    refresh();
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">
            {employee.employeeId ? "Update Employee" : "Add Employee"}
          </h4>
        </div>

        <div className="card-body">
          <form onSubmit={submitForm}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="fullName"
                  value={employee.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={employee.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Department ID</label>
                <input
                  type="number"
                  className="form-control"
                  name="departmentId"
                  value={employee.departmentId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="number"
                  className="form-control"
                  name="salary"
                  value={employee.salary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Join Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="joinDate"
                  value={employee.joinDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="text-end">
              <button type="submit" className="btn btn-success px-4">
                {employee.employeeId ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EmployeeForm;

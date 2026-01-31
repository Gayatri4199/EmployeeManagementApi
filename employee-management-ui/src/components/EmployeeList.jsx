import React, { useEffect, useState } from "react";
import api from "../services/api";

function EmployeeList({ onEdit }) {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const res = await api.get("/employee");
    setEmployees(res.data);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await api.delete(`/employee/${id}`);
      loadEmployees();
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">Employee List</h4>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-primary">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Salary</th>
                  <th style={{ width: "180px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center text-muted">
                      No employees found
                    </td>
                  </tr>
                ) : (
                  employees.map(emp => (
                    <tr key={emp.employeeId}>
                      <td>{emp.fullName}</td>
                      <td>{emp.email}</td>
                      <td>₹ {emp.salary}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => onEdit(emp)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteEmployee(emp.employeeId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeList;

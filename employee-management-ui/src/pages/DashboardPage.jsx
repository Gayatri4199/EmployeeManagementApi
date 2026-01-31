import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { FaUsers, FaUserPlus, FaBuilding, FaSignOutAlt } from "react-icons/fa";

/* Animated Counter */
const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    const duration = 1000;
    const increment = end / (duration / 50);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 50);

    return () => clearInterval(counter);
  }, [value]);

  return <h2 className="display-5 fw-bold">{count}</h2>;
};

function DashboardPage() {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [newHires, setNewHires] = useState(0);
  const [departments, setDepartments] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/employee").then(res => {
      const employees = res.data;

      setEmployeeCount(employees.length);

      const thisMonth = new Date().getMonth();
      setNewHires(
        employees.filter(emp =>
          new Date(emp.hireDate).getMonth() === thisMonth
        ).length
      );

      setDepartments(new Set(employees.map(emp => emp.department)).size);
    });
  }, []);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div
      className="vh-100 d-flex align-items-center"
      style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)"
      }}
    >
      {/* Logout Button */}
      <button
        className="btn btn-danger position-absolute top-0 end-0 m-3"
        onClick={logout}
      >
        <FaSignOutAlt className="me-2" />
        Logout
      </button>

      <div className="container text-white">
        <h2 className="mb-5 text-center fw-bold">
          Employee Management Dashboard
        </h2>

        {/* Cards */}
        <div className="row justify-content-center g-4 mb-5">
          {/* Total Employees */}
          <div className="col-md-3">
            <div
              className="card shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)"
              }}
            >
              <div className="card-body d-flex align-items-center">
                <FaUsers size={50} className="me-3" />
                <div>
                  <h5>Total Employees</h5>
                  <AnimatedCounter value={employeeCount} />
                </div>
              </div>
            </div>
          </div>

          {/* New Hires */}
          <div className="col-md-3">
            <div
              className="card shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg, #00b09b 0%, #96c93d 100%)"
              }}
            >
              <div className="card-body d-flex align-items-center">
                <FaUserPlus size={50} className="me-3" />
                <div>
                  <h5>New Hires This Month</h5>
                  <AnimatedCounter value={newHires} />
                </div>
              </div>
            </div>
          </div>

          {/* Departments */}
          <div className="col-md-3">
            <div
              className="card shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)"
              }}
            >
              <div className="card-body d-flex align-items-center">
                <FaBuilding size={50} className="me-3" />
                <div>
                  <h5>Departments</h5>
                  <AnimatedCounter value={departments} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Manage Employees Button */}
        <div className="text-center">
          <Link to="/employees" className="btn btn-lg btn-success shadow px-5">
            Manage Employees
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;

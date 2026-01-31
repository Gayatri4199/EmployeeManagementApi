import React, { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

function Employees() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => {
    setRefreshKey(prev => prev + 1);
    setSelectedEmployee(null);
  };

  return (
    <div>
      <EmployeeForm selectedEmployee={selectedEmployee} refresh={refresh} />
      <EmployeeList key={refreshKey} onEdit={setSelectedEmployee} />
    </div>
  );
}

export default Employees;

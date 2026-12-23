import { useEffect, useState } from 'react';
import EmployeeForm from './Components/EmployeeForm'
import EmployeeList from './Components/EmployeeList';
import './App.css';

function App() {

  const [employees, setEmployees] = useState(() => {
    const savedData = localStorage.getItem('employees');
    return savedData ? JSON.parse(savedData) : [];
  });

  const [editingEmployee, setEditingEmployee] = useState(null);

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      'employees',
      JSON.stringify(employees)
    );
  }, [employees]);

  // CREATE and UPDATE
  const handleSave = (employee) => {

    if (editingEmployee) {

      setEmployees(previous =>
        previous.map(emp =>
          emp.id === editingEmployee.id
            ? { ...employee, id: editingEmployee.id }
            : emp
        )
      );

      setEditingEmployee(null);

    } else {

      const newEmployee = {
        ...employee,
        id: Date.now()
      };

      setEmployees(previous => [...previous, newEmployee]);
    }
  };

  // EDIT
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
  };

  // DELETE
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmDelete) {
      setEmployees(previous =>
        previous.filter(emp => emp.id !== id)
      );

      if (editingEmployee?.id === id) {
        setEditingEmployee(null);
      }
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Employee Management System
      </h2>

      <EmployeeForm
        onSave={handleSave}
        editingEmployee={editingEmployee}
      />

      <EmployeeList
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}

export default App;
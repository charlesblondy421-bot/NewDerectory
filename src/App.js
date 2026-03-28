import { useState } from 'react';
import './App.css';

const initialEmployees = [
  { id: 1, name: 'John Doe', position: 'Software Engineer', department: 'Engineering', status: 'active' },
  { id: 2, name: 'Jane Smith', position: 'Product Manager', department: 'Product', status: 'active' },
  { id: 3, name: 'Bob Johnson', position: 'HR Specialist', department: 'Human Resources', status: 'active' },
  { id: 4, name: 'Alice Brown', position: 'Designer', department: 'Design', status: 'inactive' },
  { id: 5, name: 'Charlie Wilson', position: 'DevOps Engineer', department: 'Engineering', status: 'active' },
];

function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h3 className="employee-name">{employee.name}</h3>
      <p className="employee-position">{employee.position}</p>
      <p className="employee-department">{employee.department}</p>
      <span className={`status-badge status-${employee.status}`}>
        {employee.status === 'active' ? 'Active' : 'Inactive'}
      </span>
    </div>
  );
}

function EmployeeList({ employees }) {
  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  );
}

function EmployeeForm({ onAddEmployee }) {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    department: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.position || !formData.department) return;
    
    onAddEmployee({
      ...formData,
      id: Date.now(),
      status: 'active',
    });
    
    setFormData({ name: '', position: '', department: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="form-section">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="position">Position</label>
        <input
          type="text"
          id="position"
          name="position"
          value={formData.position}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="department">Department</label>
        <input
          type="text"
          id="department"
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="submit-btn">
        Add Employee
      </button>
    </form>
  );
}

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const addEmployee = (newEmployee) => {
    setEmployees([...employees, newEmployee]);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Employee Directory</h1>
        <p>Consult employee profiles and add new ones</p>
      </header>

      <section className="employees-section">
        <h2 className="section-title">Employee List</h2>
        <EmployeeList employees={employees} />
      </section>

      <section>
        <h2 className="section-title">Add New Employee</h2>
        <EmployeeForm onAddEmployee={addEmployee} />
      </section>
    </div>
  );
}

export default App;

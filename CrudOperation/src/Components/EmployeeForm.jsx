import { useEffect, useState } from 'react';

function EmployeeForm({ onSave, editingEmployee }) {

    const [employee, setEmployee] = useState({
        name: '',
        email: '',
        department: '',
        salary: ''
    });

    useEffect(() => {
        if (editingEmployee) {
            setEmployee(editingEmployee);
        } else {
            setEmployee({
                name: '',
                email: '',
                department: '',
                salary: ''
            });
        }
    }, [editingEmployee]);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            ...employee,
            salary: Number(employee.salary)
        });

        setEmployee({
            name: '',
            email: '',
            department: '',
            salary: ''
        });
    };

    return (
        <div className="card p-3 mb-4">
            <h4>
                {editingEmployee ? 'Edit Employee' : 'Add Employee'}
            </h4>

            <form onSubmit={handleSubmit}>
                <div className="row">

                    <div className="col-md-6 mb-3">
                        <label htmlFor="name" className="form-label">Employee Name</label>
                        <input
                            className="form-control"
                            name="name"
                            value={employee.name}
                            onChange={handleChange}
                            placeholder="Enter name"
                            required
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={employee.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            required
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label>Department</label>
                        <input
                            className="form-control"
                            name="department"
                            value={employee.department}
                            onChange={handleChange}
                            placeholder="Enter department"
                            required
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label>Salary</label>
                        <input
                            type="number"
                            min="0"
                            className="form-control"
                            name="salary"
                            value={employee.salary}
                            onChange={handleChange}
                            placeholder="Enter salary"
                            required
                        />
                    </div>

                </div>

                <button className="btn btn-primary me-2" type="submit">
                    {editingEmployee ? 'Update Employee' : 'Add Employee'}
                </button>

            </form>
        </div>
    );
}

export default EmployeeForm;
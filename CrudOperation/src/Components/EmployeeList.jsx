function EmployeeList({ employees, onEdit, onDelete }) {

  return (
    <div className="card p-3">

      <h4>Employee List</h4>

      <div className="table-responsive">

        <table className="table table-bordered table-striped">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No Employee Found
                </td>
              </tr>
            ) : (

              employees.map((emp, index) => (

                <tr key={emp.id}>
                  <td>{index + 1}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td>{emp.salary}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => onEdit(emp)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(emp.id)}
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
  );
}

export default EmployeeList;
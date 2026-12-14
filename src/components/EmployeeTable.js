import { useState } from "react";
import { Button, Form, Table } from "react-bootstrap";

function getFirstName(employee) {
  return employee.empName.firstName;
}

function getLastName(employee) {
  return employee.empName.lastName;
}

function getEmployeeName(employee) {
  return `${getFirstName(employee)} ${getLastName(employee)}`.trim();
}

function EmployeeTable({ employees, departments, projects, workons, onDelete }) {
  const [searchText, setSearchText] = useState("");
  const [sortDirection, setSortDirection] = useState("desc");

  function getDepartmentName(departmentId) {
    for (const department of departments) {
      if (String(department.id) === String(departmentId)) {
        return department.depName;
      }
    }

    return "Unassigned";
  }

  function getProjectNames(employeeId) {
    const projectNames = [];

    for (const project of projects) {
      for (const workon of workons) {
        const employeeMatches = String(workon.empId) === String(employeeId);
        const projectMatches = String(workon.proId) === String(project.id);

        if (employeeMatches && projectMatches) {
          projectNames.push(project.proName);
          break;
        }
      }
    }

    return projectNames;
  }

  function handleSalarySort() {
    setSortDirection((direction) => (direction === "desc" ? "asc" : "desc"));
  }

  async function handleDelete(employee) {
    const confirmed = window.confirm(`Delete ${getEmployeeName(employee)}?`);
    if (!confirmed) {
      return;
    }

    try {
      await onDelete(employee.id);
    } catch {
      window.alert("Could not delete employee. Please try again.");
    }
  }

  const search = searchText.trim().toLowerCase();
  const visibleEmployees = [];

  for (const employee of employees) {
    const employeeName = `${getFirstName(employee)} ${getLastName(employee)}`;
    if (employeeName.toLowerCase().includes(search)) {
      visibleEmployees.push(employee);
    }
  }

  visibleEmployees.sort((firstEmployee, secondEmployee) => {
    const salaryDifference =
      Number(firstEmployee.empSalary) - Number(secondEmployee.empSalary);
    return sortDirection === "desc" ? -salaryDifference : salaryDifference;
  });

  return (
    <>
      <Form.Group className="mb-3" controlId="employee-search">
        <Form.Control
          type="text"
          placeholder="Search by Employee Name(e.g: 'An', 'Tran',...)"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </Form.Group>

      {visibleEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <Table className="employee-table" responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>
                <button
                  className="btn btn-link p-0 text-white text-decoration-none"
                  onClick={handleSalarySort}
                >
                  <strong>Salary</strong>
                </button>
              </th>
              <th>Dependents</th>
              <th>Department</th>
              <th>Participating Projects</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{getEmployeeName(employee)}</td>
                <td>
                  {Number(employee.empSalary).toLocaleString("en-US")} VND
                </td>
                <td>{employee.dependents?.length || 0}</td>
                <td>{getDepartmentName(employee.depId)}</td>
                <td>{getProjectNames(employee.id).join(", ") || "—"}</td>
                <td className="text-nowrap">
                  <Button
                    className="me-1"
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(employee)}
                  >
                    Delete
                  </Button>
                  <Button className="me-1" size="sm" variant="warning" disabled>
                    Edit
                  </Button>
                  <Button size="sm" variant="secondary" disabled>
                    Detail
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}

export default EmployeeTable;

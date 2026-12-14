import { useState } from "react";
import { Button, Form, Table } from "react-bootstrap";

function getFirstName(employee) {
  if (typeof employee.empName === "string") {
    return employee.empName.split(" ")[0] || "";
  }

  return employee.empName?.firstName || "";
}

function getLastName(employee) {
  if (typeof employee.empName === "string") {
    return employee.empName.split(" ").slice(1).join(" ");
  }

  return employee.empName?.lastName || "";
}

function getEmployeeName(employee) {
  return `${getFirstName(employee)} ${getLastName(employee)}`.trim();
}

function EmployeeTable({ employees, departments, projects, workons }) {
  const [searchText, setSearchText] = useState("");
  const [sortDirection, setSortDirection] = useState("desc");

  function getDepartmentName(departmentId) {
    const department = departments.find(
      (item) => String(item.id) === String(departmentId),
    );

    return department ? department.depName : "Unassigned";
  }

  function getProjectNames(employeeId) {
    const employeeProjectIds = workons
      .filter((workon) => String(workon.empId) === String(employeeId))
      .map((workon) => String(workon.proId));

    return projects
      .filter((project) => employeeProjectIds.includes(String(project.id)))
      .map((project) => project.proName);
  }

  function handleSalarySort() {
    setSortDirection((direction) => (direction === "desc" ? "asc" : "desc"));
  }

  const search = searchText.trim().toLowerCase();
  const visibleEmployees = employees
    .filter((employee) =>
      `${getFirstName(employee)} ${getLastName(employee)}`
        .toLowerCase()
        .includes(search),
    )
    .sort((first, second) => {
      const salaryDifference =
        Number(first.empSalary) - Number(second.empSalary);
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
                  <Button className="me-1" size="sm" variant="danger" disabled>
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

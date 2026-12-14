import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation, Routes, Route } from "react-router-dom";
import { Alert, Col, Container, Row, Spinner } from "react-bootstrap";
import DepartmentFilter from "./components/DepartmentFilter";
import EmployeeHeader from "./components/EmployeeHeader";
import EmployeeTable from "./components/EmployeeTable";
import CreateEmployeePage from "./components/CreateEmployeePage";
import "./App.css";

const API_URL = "http://localhost:9999";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const isCreatePage = location.pathname === "/employees/create";

  useEffect(() => {
    async function loadData() {
      try {
        const employeesResponse = await axios.get(`${API_URL}/employees`);
        const departmentsResponse = await axios.get(`${API_URL}/departments`);
        const projectsResponse = await axios.get(`${API_URL}/projects`);
        const workonsResponse = await axios.get(`${API_URL}/workons`);

        setEmployees(employeesResponse.data);
        setDepartments(departmentsResponse.data);
        setProjects(projectsResponse.data);
        setWorkons(workonsResponse.data);
      } catch {
        setError(
          "Could not load employee data. Check that JSON Server is running on port 9999.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function createEmployee(employee) {
    let highestId = 0;

    for (const currentEmployee of employees) {
      const currentId = Number(currentEmployee.id);
      if (Number.isInteger(currentId) && currentId > highestId) {
        highestId = currentId;
      }
    }

    const nextId = String(highestId + 1);
    const response = await axios.post(`${API_URL}/employees`, {
      ...employee,
      id: nextId,
    });
    setEmployees((currentEmployees) => [...currentEmployees, response.data]);
    navigate("/");
  }

  async function deleteEmployee(employeeId) {
    await axios.delete(`${API_URL}/employees/${employeeId}`);
    setEmployees((currentEmployees) =>
      currentEmployees.filter(
        (employee) => String(employee.id) !== String(employeeId),
      ),
    );
  }

  let filteredEmployees = employees;
  if (selectedDepartments.length > 0) {
    filteredEmployees = employees.filter((employee) =>
      selectedDepartments.includes(String(employee.depId)),
    );
  }

  return (
    <>
      <EmployeeHeader
        isCreatePage={isCreatePage}
        onCreate={() => navigate(isCreatePage ? "/" : "/employees/create")}
      />

      {loading ? (
        <Container className="py-4"><Spinner animation="border" role="status" /></Container>
      ) : error ? (
        <Container className="py-4"><Alert variant="danger">{error}</Alert></Container>
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              <Container className="py-4">
                <Row className="g-3">
                  <Col xs={12} md={4}>
                    <DepartmentFilter
                      departments={departments}
                      selectedDepartments={selectedDepartments}
                      onChange={setSelectedDepartments}
                      onReset={() => setSelectedDepartments([])}
                    />
                  </Col>
                  <Col xs={12} md={8}>
                    <h1 className="mb-3"><strong>Employees Directory</strong></h1>
                    <EmployeeTable
                      employees={filteredEmployees}
                      departments={departments}
                      projects={projects}
                      workons={workons}
                      onDelete={deleteEmployee}
                    />
                  </Col>
                </Row>
              </Container>
            }
          />
          <Route
            path="/employees/create"
            element={
              <CreateEmployeePage
                departments={departments}
                onSave={createEmployee}
                onCancel={() => navigate("/")}
              />
            }
          />
        </Routes>
      )}
    </>
  );
}

export default App;

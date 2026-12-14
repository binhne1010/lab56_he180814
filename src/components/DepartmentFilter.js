import { Button, Form } from 'react-bootstrap';

function DepartmentFilter({ departments, selectedDepartments, onChange, onReset }) {
  function toggleDepartment(departmentId) {
    const id = String(departmentId);
    const newSelection = [...selectedDepartments];
    const selectedIndex = newSelection.indexOf(id);

    if (selectedIndex === -1) {
      newSelection.push(id);
    } else {
      newSelection.splice(selectedIndex, 1);
    }

    onChange(newSelection);
  }

  return (
    <section className="department-filter bg-white">
      <h2 className="department-filter-heading">Departments</h2>
      <div className="p-3">
        {departments.map((department) => (
          <Form.Check
            key={department.id}
            className="mb-2"
            type="checkbox"
            id={`department-${department.id}`}
            label={department.depName}
            checked={selectedDepartments.includes(String(department.id))}
            onChange={() => toggleDepartment(department.id)}
          />
        ))}

        {selectedDepartments.length > 0 && (
          <Button className="mt-2" variant="outline-secondary" size="sm" onClick={onReset}>
            Reset filters
          </Button>
        )}
      </div>
    </section>
  );
}

export default DepartmentFilter;

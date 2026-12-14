import { useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap";

const initialForm = {
  firstName: "",
  lastName: "",
  salary: "",
  departmentId: "",
  gender: "",
  birthDate: "",
};

function CreateEmployeePage({ departments, onSave, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setSaveError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    const salary = Number(form.salary);
    const newErrors = {};

    if (!firstName) newErrors.firstName = "First name is required.";
    if (!lastName) newErrors.lastName = "Last name is required.";
    if (form.salary.trim() === "" || !Number.isInteger(salary) || salary < 0) {
      newErrors.salary = "Salary must be a whole number greater than or equal to 0.";
    }
    if (!form.departmentId) newErrors.departmentId = "Please select a department.";
    if (!form.gender) newErrors.gender = "Please select a gender.";
    if (!form.birthDate) newErrors.birthDate = "Date of birth is required.";

    setErrors(newErrors);
    if (
      newErrors.firstName ||
      newErrors.lastName ||
      newErrors.salary ||
      newErrors.departmentId ||
      newErrors.gender ||
      newErrors.birthDate
    ) {
      return;
    }

    setSaving(true);
    setSaveError("");
    try {
      await onSave({
        empName: { firstName, lastName },
        empSalary: salary,
        depId: Number(form.departmentId),
        empGender: form.gender,
        empBirthdate: form.birthDate,
        dependents: [],
      });
    } catch {
      setSaveError("Could not save the employee. Please try again.");
      setSaving(false);
    }
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Create employee</h1>

      <Form className="bg-white border rounded p-4" onSubmit={handleSubmit} noValidate>
        {saveError && <Alert variant="danger">{saveError}</Alert>}

        <Form.Group className="mb-3" controlId="employee-first-name">
          <Form.Label>First name</Form.Label>
          <Form.Control
            name="firstName"
            value={form.firstName}
            onChange={updateField}
            isInvalid={Boolean(errors.firstName)}
          />
          <Form.Control.Feedback type="invalid">{errors.firstName}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="employee-last-name">
          <Form.Label>Last name</Form.Label>
          <Form.Control
            name="lastName"
            value={form.lastName}
            onChange={updateField}
            isInvalid={Boolean(errors.lastName)}
          />
          <Form.Control.Feedback type="invalid">{errors.lastName}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="employee-salary">
          <Form.Label>Salary (VND)</Form.Label>
          <Form.Control
            name="salary"
            type="number"
            min="0"
            step="1"
            value={form.salary}
            onChange={updateField}
            isInvalid={Boolean(errors.salary)}
          />
          <Form.Control.Feedback type="invalid">{errors.salary}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="employee-department">
          <Form.Label>Department</Form.Label>
          <Form.Select
            name="departmentId"
            value={form.departmentId}
            onChange={updateField}
            isInvalid={Boolean(errors.departmentId)}
          >
            <option value="">Select a department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.depName}
              </option>
            ))}
          </Form.Select>
          <Form.Control.Feedback type="invalid">{errors.departmentId}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="employee-gender">
          <Form.Label>Gender</Form.Label>
          <Form.Select
            name="gender"
            value={form.gender}
            onChange={updateField}
            isInvalid={Boolean(errors.gender)}
          >
            <option value="">Select a gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4" controlId="employee-birth-date">
          <Form.Label>Date of birth</Form.Label>
          <Form.Control
            name="birthDate"
            type="date"
            value={form.birthDate}
            onChange={updateField}
            isInvalid={Boolean(errors.birthDate)}
          />
          <Form.Control.Feedback type="invalid">{errors.birthDate}</Form.Control.Feedback>
        </Form.Group>

        <Button className="me-2" variant="primary" type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </Button>
        <Button variant="secondary" type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
      </Form>
    </Container>
  );
}

export default CreateEmployeePage;

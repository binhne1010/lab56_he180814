import { Button, Container, Navbar } from 'react-bootstrap';

function EmployeeHeader({ onCreate, isCreatePage }) {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>Employee System</Navbar.Brand>
        <Button variant="primary" onClick={onCreate}>
          {isCreatePage ? "Back to employees" : "Create employee"}
        </Button>
      </Container>
    </Navbar>
  );
}

export default EmployeeHeader;

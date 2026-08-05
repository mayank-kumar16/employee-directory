export const fetchEmployees = async () => {
  const EMPLOYEES_API = 'http://localhost:3001/employees';
  const response = await fetch(EMPLOYEES_API);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Could not fetch employees.');
  }

  return data;
};

export const fetchEmployeeById = async (id) => {
  const EMPLOYEE_API = `http://localhost:3001/employees/${id}`;
  const response = await fetch(EMPLOYEE_API);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Could not fetch employee.');
  }
  return data;
};

export const createEmployee = async (employeeData) => {
  const EMPLOYEES_API = 'http://localhost:3001/employees';
  const response = await fetch(EMPLOYEES_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employeeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Could not create employee.');
  }

  return data;
};

export const updateEmployee = async (id, employeeData) => {
  const EMPLOYEE_API = `http://localhost:3001/employees/${id}`;
  const response = await fetch(EMPLOYEE_API, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(employeeData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Could not update employee.');
  }

  return data;
};

export const deleteEmployee = async (id) => {
  const EMPLOYEE_API = `http://localhost:3001/employees/${id}`;
  const response = await fetch(EMPLOYEE_API, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || 'Could not delete employee.');
  }

  return true;
};

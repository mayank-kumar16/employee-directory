import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchEmployees, deleteEmployee } from '../services/employeeService';
import {
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaUserTie,
  FaBuilding,
  FaBriefcase,
  FaUsers,
} from 'react-icons/fa';

const Employees = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const getEmployees = async () => {
      try {
        const data = await fetchEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Error fetching employees:', error);
      }
    };

    getEmployees();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      setEmployees((prevEmployees) => {
        return prevEmployees.filter((employee) => {
          return employee.id !== id;
        });
      });
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10 flex flex-col justify-between gap-6 rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 p-8 text-white shadow-xl md:flex-row md:items-center">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-xl bg-white/20 p-3">
                <FaUsers className="text-2xl" />
              </div>

              <h1 className="text-4xl font-bold">Employees</h1>
            </div>

            <p className="text-indigo-100">
              Manage employee records, edit information and monitor your
              workforce.
            </p>
          </div>

          <Link
            to="/employees/new"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
          >
            <FaPlus />
            Add Employee
          </Link>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {employees.map((employee) => (
            <div
              key={employee.id}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl">
                  <FaUserTie />
                </div>

                <h2 className="text-2xl font-bold">{employee.name}</h2>

                <p className="mt-1 text-indigo-100">
                  Employee ID: #{employee.id}
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-100 p-3">
                    <FaBuilding className="text-blue-600" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Department</p>
                    <p className="font-semibold text-slate-800">
                      {employee.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-emerald-100 p-3">
                    <FaBriefcase className="text-emerald-600" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Position</p>
                    <p className="font-semibold text-slate-800">
                      {employee.position}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <Link
                    to={`/employees/${employee.id}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
                  >
                    <FaEye />
                  </Link>

                  <Link
                    to={`/employees/${employee.id}/edit`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 font-medium text-white transition hover:bg-amber-600"
                  >
                    <FaEdit />
                  </Link>

                  <button
                    onClick={() => {
                      handleDelete(employee.id);
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-medium text-white transition hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {employees.length === 0 && (
          <div className="mt-16 rounded-3xl bg-white p-12 text-center shadow-md">
            <FaUsers className="mx-auto mb-5 text-6xl text-slate-300" />

            <h2 className="text-2xl font-bold text-slate-700">
              No Employees Found
            </h2>

            <p className="mt-3 text-slate-500">
              Start by adding your first employee to the system.
            </p>

            <Link
              to="/employees/new"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              <FaPlus />
              Add Employee
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;

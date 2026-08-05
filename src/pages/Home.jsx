import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchEmployees } from '../services/employeeService';
import {
  FaUsers,
  FaMoneyBillWave,
  FaArrowRight,
  FaUserPlus,
  FaBriefcase,
} from 'react-icons/fa';

const Home = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getEmployees = async () => {
      try {
        const data = await fetchEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Error fetching employees:', error);
      } finally {
        setLoading(false);
      }
    };

    getEmployees();
  }, []);

  const averageSalary =
    employees.length > 0
      ? Math.round(
          employees.reduce(
            (sum, employee) => sum + Number(employee.salary),
            0
          ) / employees.length
        )
      : 0;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 p-10 text-white shadow-2xl">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur">
                <FaBriefcase />
                Employee Management Dashboard
              </div>

              <h1 className="max-w-3xl text-5xl font-extrabold leading-tight">
                Welcome to Employee Management System
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-indigo-100">
                Manage employee information, maintain records, and keep your
                organization organized from one centralized dashboard.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/employees"
                  className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100"
                >
                  View Employees
                  <FaArrowRight />
                </Link>

                <Link
                  to="/employees/new"
                  className="flex items-center gap-2 rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-indigo-700"
                >
                  <FaUserPlus />
                  Add Employee
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex">
              <div className="rounded-full bg-white/10 p-10 backdrop-blur">
                <FaUsers className="text-[170px] text-white/90" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="group rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Employees
                </p>

                <h2 className="mt-3 text-5xl font-bold text-slate-800">
                  {loading ? '--' : employees.length}
                </h2>

                <p className="mt-3 text-slate-500">
                  Employees currently registered
                </p>
              </div>

              <div className="rounded-2xl bg-blue-100 p-5">
                <FaUsers className="text-3xl text-blue-600" />
              </div>
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Average Salary
                </p>

                <h2 className="mt-3 text-4xl font-bold text-slate-800">
                  {loading ? '--' : `₹${averageSalary.toLocaleString()}`}
                </h2>

                <p className="mt-3 text-slate-500">Average employee salary</p>
              </div>

              <div className="rounded-2xl bg-purple-100 p-5">
                <FaMoneyBillWave className="text-3xl text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-white p-8 shadow-md">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
              <FaBriefcase className="text-xl text-blue-600" />
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              About the System
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            This Employee Management System provides a centralized platform to
            manage employee records. Administrators can add new employees,
            update employee information, view employee profiles, and remove
            records whenever required through a clean, modern, and user-friendly
            dashboard.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;

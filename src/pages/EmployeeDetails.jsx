import { useParams } from 'react-router-dom';
import { fetchEmployeeById } from '../services/employeeService';
import { useState, useEffect } from 'react';
import {
  FaUserTie,
  FaEnvelope,
  FaBuilding,
  FaBriefcase,
  FaMoneyBillWave,
  FaIdBadge,
} from 'react-icons/fa';

const EmployeeDetails = () => {
  const [employee, setEmployee] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const getEmployee = async () => {
      try {
        const data = await fetchEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        console.error('Error fetching employee:', error);
      }
    };
    getEmployee();
  }, [id]);

  if (!employee) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
            <FaUserTie className="text-4xl text-red-500" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            Employee Not Found
          </h2>

          <p className="mt-3 text-slate-500">
            We couldn't find the employee you're looking for. The record may
            have been removed or doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 px-10 py-8 text-white">
          <div className="flex items-center gap-5">
            <div className="rounded-full bg-white/20 p-5">
              <FaUserTie className="text-5xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold">{employee.name}</h1>

              <p className="mt-2 text-indigo-100">
                Employee Profile Information
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-10">
          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-blue-100 p-4">
              <FaIdBadge className="text-2xl text-blue-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Employee ID</p>
              <p className="text-lg font-semibold text-slate-800">
                #{employee.id}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-indigo-100 p-4">
              <FaEnvelope className="text-2xl text-indigo-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Email Address</p>
              <p className="text-lg font-semibold text-slate-800">
                {employee.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-emerald-100 p-4">
              <FaBuilding className="text-2xl text-emerald-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Department</p>
              <p className="text-lg font-semibold text-slate-800">
                {employee.department}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-purple-100 p-4">
              <FaBriefcase className="text-2xl text-purple-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Position</p>
              <p className="text-lg font-semibold text-slate-800">
                {employee.position}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5">
            <div className="rounded-xl bg-amber-100 p-4">
              <FaMoneyBillWave className="text-2xl text-amber-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Salary</p>
              <p className="text-lg font-semibold text-slate-800">
                ₹{employee.salary.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;

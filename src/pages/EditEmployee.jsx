import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fetchEmployeeById } from '../services/employeeService';
import Loader from '../components/Loader';
import { updateEmployee } from '../services/employeeService';
import {
  FaUserEdit,
  FaUser,
  FaEnvelope,
  FaBuilding,
  FaBriefcase,
  FaMoneyBillWave,
} from 'react-icons/fa';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
    salary: '',
  });

  const [loader, setLoader] = useState(true);

  useEffect(() => {
    const getEmployee = async () => {
      try {
        const data = await fetchEmployeeById(id);
        setEmployee(data);
      } catch (error) {
        console.error('Error fetching employee:', error);
      } finally {
        setLoader(false);
      }
    };
    getEmployee();
  }, [id]);

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        department: employee.department,
        position: employee.position,
        salary: employee.salary,
      });
    }
  }, [employee]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => {
      return {
        ...prevData,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await updateEmployee(id, formData);
      navigate('/employees');
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  if (loader) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-600 px-10 py-8 text-white">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-white/20 p-4">
              <FaUserEdit className="text-3xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold">Edit Employee</h1>

              <p className="mt-2 text-indigo-100">
                Update employee information and save the latest changes.
              </p>
            </div>
          </div>
        </div>

        <form className="space-y-6 p-10" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="mb-2 flex items-center gap-2 font-semibold text-slate-700"
            >
              <FaUser className="text-indigo-600" />
              Name
            </label>

            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 flex items-center gap-2 font-semibold text-slate-700"
            >
              <FaEnvelope className="text-indigo-600" />
              Email
            </label>

            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="department"
              className="mb-2 flex items-center gap-2 font-semibold text-slate-700"
            >
              <FaBuilding className="text-indigo-600" />
              Department
            </label>

            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="position"
              className="mb-2 flex items-center gap-2 font-semibold text-slate-700"
            >
              <FaBriefcase className="text-indigo-600" />
              Position
            </label>

            <input
              type="text"
              id="position"
              name="position"
              value={formData.position}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label
              htmlFor="salary"
              className="mb-2 flex items-center gap-2 font-semibold text-slate-700"
            >
              <FaMoneyBillWave className="text-indigo-600" />
              Salary
            </label>

            <input
              type="number"
              id="salary"
              name="salary"
              value={formData.salary}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 transition-all duration-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            <FaUserEdit />
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditEmployee;

import { NavLink } from 'react-router-dom';
import { FaUsers } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b border-slate-200 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-3 rounded-xl shadow-md">
            <FaUsers className="text-white text-xl" />
          </div>

          <h1 className="text-2xl font-bold tracking-wide text-slate-800">
            EMPM
          </h1>
        </div>
        <ul className="flex items-center gap-4">
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => {
                return isActive
                  ? 'font-semibold text-indigo-700 bg-indigo-100 px-5 py-2 rounded-lg'
                  : 'font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-100 px-5 py-2 rounded-lg transition-all duration-200';
              }}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/employees"
              className={({ isActive }) => {
                return isActive
                  ? 'font-semibold text-indigo-700 bg-indigo-100 px-5 py-2 rounded-lg'
                  : 'font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-100 px-5 py-2 rounded-lg transition-all duration-200';
              }}
            >
              Employees
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

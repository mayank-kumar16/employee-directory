import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Employees from '../pages/Employees';
import NotFound from '../pages/NotFound';
import Layout from '../components/Layout';
import EmployeeDetails from '../pages/EmployeeDetails';
import AddEmployee from '../pages/AddEmployee';
import EditEmployee from '../pages/EditEmployee';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/employees',
        element: <Employees />,
      },
      {
        path: '/employees/:id',
        element: <EmployeeDetails />,
      },
      {
        path: '/employees/:id/edit',
        element: <EditEmployee />,
      },
      {
        path: '/employees/new',
        element: <AddEmployee />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;

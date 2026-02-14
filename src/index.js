import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Admin from './Admin/Admin';
import LoginScreen from './Admin/LoginScreen';
import { UserProvider } from './Context/UserProvider';
import Labour from './Admin/Labour';

const router = createBrowserRouter([ { path: '/', element: <LoginScreen /> },  {
  path: '/admin',
  element: <Admin />,
},{
  path: '/labour',
  element: <Labour />,
}])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <UserProvider>
  <React.StrictMode>
    <RouterProvider router={router} />

  </React.StrictMode></UserProvider>,



);
reportWebVitals();

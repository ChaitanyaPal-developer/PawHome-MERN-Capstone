import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Pets from './pages/Pets';
import PetDetails from './pages/PetDetails';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import { Favourites, MyApplications } from './pages/AdopterPages';

function AppRoutes() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path="pets" element={<Pets/>}/>
    <Route path="pets/:id" element={<PetDetails/>}/>
    <Route path="login" element={<Auth mode="login"/>}/>
    <Route path="register" element={<Auth mode="register"/>}/>
    <Route element={<ProtectedRoute roles={['adopter']}/>}>
      <Route path="favourites" element={<Favourites/>}/>
      <Route path="my-applications" element={<MyApplications/>}/>
    </Route>
    <Route element={<ProtectedRoute roles={['shelter','admin']}/>}>
      <Route path="dashboard" element={<Dashboard/>}/>
    </Route>
    <Route element={<ProtectedRoute roles={['admin']}/>}>
      <Route path="admin" element={<Admin/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Route></Routes>;
}
export default function App() {
  return <AuthProvider><BrowserRouter><AppRoutes/></BrowserRouter></AuthProvider>;
}

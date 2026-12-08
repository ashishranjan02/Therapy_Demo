import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import SiteLayout from './components/SiteLayout';
import DashboardLayout from './components/DashboardLayout';
import ProfileForm from './components/ProfileForm';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Book from './pages/Book';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import ConsultantDashboard from './pages/consultant/Dashboard';
import ConsultantPatients from './pages/consultant/Patients';
import AdminDashboard from './pages/admin/Dashboard';
import AdminConsultants from './pages/admin/Consultants';
import AdminPatients from './pages/admin/Patients';
import AdminBookings from './pages/admin/Bookings';

const consultantLinks = [
  { to: '/consultant', label: 'Schedule', end: true },
  { to: '/consultant/patients', label: 'Patients' },
  { to: '/consultant/profile', label: 'My profile' },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/consultants', label: 'Consultants' },
  { to: '/admin/patients', label: 'Patients' },
  { to: '/admin/bookings', label: 'Bookings' },
  { to: '/admin/profile', label: 'My profile' },
];

export default function App() {
  return (
    <Routes>
      {/* Public + customer */}
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/book/:id" element={<ProtectedRoute roles={['customer']}><Book /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute roles={['customer']}><MyBookings /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute roles={['customer']}><Profile /></ProtectedRoute>} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Consultant */}
      <Route path="/consultant" element={<ProtectedRoute roles={['consultant']}><DashboardLayout title="Consultant" links={consultantLinks} /></ProtectedRoute>}>
        <Route index element={<ConsultantDashboard />} />
        <Route path="patients" element={<ConsultantPatients />} />
        <Route path="profile" element={<ProfileForm />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute roles={['admin']}><DashboardLayout title="Administrator" links={adminLinks} /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="consultants" element={<AdminConsultants />} />
        <Route path="patients" element={<AdminPatients />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="profile" element={<ProfileForm />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

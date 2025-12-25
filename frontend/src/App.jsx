import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchFlights from './pages/SearchFlights';
import FlightDetails from './pages/FlightDetails';
import SeatSelection from './pages/SeatSelection';
import Payment from './pages/Payment';
import Ticket from './pages/Ticket';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardAgent from './pages/DashboardAgent';
import BoardingScan from './pages/BoardingScan';
import Statistics from './pages/Statistics';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/search" element={<SearchFlights />} />
              <Route path="/flight/:id" element={<FlightDetails />} />
              
              {/* Protected Routes */}
              <Route path="/seat-selection" element={
                <ProtectedRoute>
                  <SeatSelection />
                </ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              } />
              <Route path="/ticket" element={
                <ProtectedRoute>
                  <Ticket />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute role="admin">
                  <DashboardAdmin />
                </ProtectedRoute>
              } />
              <Route path="/agent" element={
                  <DashboardAgent />
              } />
              <Route path="/boarding" element={
                <ProtectedRoute role="boarding">
                  <BoardingScan />
                </ProtectedRoute>
              } />
              <Route path="/stats" element={
                <ProtectedRoute role="admin">
                  <Statistics />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
    
  );
  <div className="bg-blue-500 text-white p-4">
  Tailwind is working!
</div>
}

export default App;
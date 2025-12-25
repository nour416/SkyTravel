import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaPlane, FaDollarSign, FaChartLine, FaCalendarAlt, FaUserPlus, FaCog, FaBell } from 'react-icons/fa';

const DashboardAdmin = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [stats, setStats] = useState({});
  const [recentFlights, setRecentFlights] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);

  // Couleurs selon status
  const getStatusColor = (status) => {
    switch (status) {
      case 'On Time':
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Boarding': return 'bg-blue-100 text-blue-800';
      case 'Delayed': return 'bg-yellow-100 text-yellow-800';
      case 'Scheduled': return 'bg-gray-100 text-gray-800';
      case 'Pending': return 'bg-orange-100 text-orange-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Fetch stats, flights, bookings
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // Stats
    fetch('http://localhost:5000/api/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));

    // Recent flights
    fetch('http://localhost:5000/api/flights?limit=5', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setRecentFlights(data))
      .catch(err => console.error(err));

    // Recent bookings
    fetch('http://localhost:5000/api/reservations?limit=5', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setRecentBookings(data))
      .catch(err => console.error(err));

  }, [token, navigate]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome back, Administrator.</p>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            <FaUserPlus className="mr-2" />
            Add User
          </button>
          <button className="flex items-center bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg">
            <FaCog className="mr-2" />
            Settings
          </button>
          <button className="relative p-2 text-gray-600 hover:text-gray-800">
            <FaBell className="text-xl" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Passengers</p>
              <p className="text-2xl font-bold">{stats.totalPassengers?.toLocaleString() || 0}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <FaUsers className="text-blue-600 text-xl" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Flights</p>
              <p className="text-2xl font-bold">{stats.activeFlights || 0}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <FaPlane className="text-green-600 text-xl" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Revenue Today</p>
              <p className="text-2xl font-bold">${stats.revenueToday?.toLocaleString() || 0}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <FaDollarSign className="text-purple-600 text-xl" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Occupancy Rate</p>
              <p className="text-2xl font-bold">{stats.occupancyRate || 0}%</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <FaChartLine className="text-orange-600 text-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Flights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Flights</h2>
          <div className="space-y-4">
            {recentFlights.map(flight => (
              <div
                key={flight.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => navigate(`/flights/${flight.id}`)}
              >
                <div>
                  <p className="font-medium">{flight.route}</p>
                  <p className="text-sm text-gray-600">Flight {flight.id}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(flight.status)}`}>
                    {flight.status}
                  </span>
                  <p className="text-sm text-gray-600 mt-1">{flight.passengers || 0} passengers</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Bookings</h2>
          <div className="space-y-4">
            {recentBookings.map(booking => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => navigate(`/tickets/${booking.id}`)}
              >
                <div>
                  <p className="font-medium">{booking.passenger}</p>
                  <p className="text-sm text-gray-600">Booking #{booking.id}</p>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                  <p className="font-medium mt-1">${booking.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;

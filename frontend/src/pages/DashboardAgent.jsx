import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaUserPlus, FaEdit, FaPrint, FaEnvelope, FaPhone } from 'react-icons/fa';

const DashboardAgent = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('bookings');
  const [recentBookings, setRecentBookings] = useState([]);
  const [passengerList, setPassengerList] = useState([]);
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch Bookings
    fetch('http://localhost:5000/api/reservations?limit=5', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setRecentBookings(data))
      .catch(err => console.error(err));

    // Fetch Passengers
    fetch('http://localhost:5000/api/passengers?limit=5', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setPassengerList(data))
      .catch(err => console.error(err));

    // Fetch Flights
    fetch('http://localhost:5000/api/flights?limit=5', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setFlights(data))
      .catch(err => console.error(err));
  }, [token, navigate]);

  // Navigation helpers
  const goToBooking = (id) => navigate(`/tickets/${id}`);
  const goToPassenger = (id) => navigate(`/passengers/${id}`);
  const goToFlight = (id) => navigate(`/flights/${id}`);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Agent Dashboard</h1>
        <p className="text-gray-600">Manage bookings, passengers, and flights</p>
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search bookings, passengers, or flights..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex space-x-4">
          <button onClick={() => navigate('/new-booking')} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg">
            <FaUserPlus className="mr-2" /> New Booking
          </button>
          <button onClick={() => navigate('/manage-flight')} className="flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg">
            <FaEdit className="mr-2" /> Manage Flight
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <div className="flex space-x-8">
          {['bookings', 'passengers', 'flights'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'bookings' && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b"><h2 className="text-xl font-bold text-gray-800">Recent Bookings</h2></div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Booking ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Passenger</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Flight</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentBookings.map(b => (
                  <tr key={b.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => goToBooking(b.id)}>
                    <td className="px-6 py-4 font-medium">{b.id}</td>
                    <td className="px-6 py-4">{b.passenger}</td>
                    <td className="px-6 py-4">{b.flight}</td>
                    <td className="px-6 py-4">{b.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${b.status === 'Confirmed' ? 'bg-green-100 text-green-800' : b.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{b.status}</span>
                    </td>
                    <td className="px-6 py-4 flex space-x-2">
                      <FaEdit className="text-blue-600 hover:text-blue-800" />
                      <FaPrint className="text-gray-600 hover:text-gray-800" />
                      <FaEnvelope className="text-green-600 hover:text-green-800" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'passengers' && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b"><h2 className="text-xl font-bold text-gray-800">Passenger Management</h2></div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Passenger ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Passport</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {passengerList.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => goToPassenger(p.id)}>
                    <td className="px-6 py-4 font-medium">{p.id}</td>
                    <td className="px-6 py-4">{p.name}</td>
                    <td className="px-6 py-4 font-mono">{p.passport}</td>
                    <td className="px-6 py-4 flex items-center"><FaPhone className="text-gray-400 mr-2" />{p.phone}</td>
                    <td className="px-6 py-4">{p.bookings}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'flights' && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b"><h2 className="text-xl font-bold text-gray-800">Flight Management</h2></div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Flight Number</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Departure</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seats</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {flights.map(f => (
                  <tr key={f.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => goToFlight(f.id)}>
                    <td className="px-6 py-4 font-medium">{f.id}</td>
                    <td className="px-6 py-4">{f.route}</td>
                    <td className="px-6 py-4">{f.time}</td>
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-medium">{f.seats}</span>
                        <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: `${parseInt(f.seats.split('/')[0]) / parseInt(f.seats.split('/')[1]) * 100}%`}}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${f.status === 'Open' ? 'bg-green-100 text-green-800' : f.status === 'Almost Full' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{f.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardAgent;

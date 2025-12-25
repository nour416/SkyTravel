import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockFlights } from '../data/mockData';
import { FaSearch, FaCalendarAlt, FaPlaneDeparture, FaPlaneArrival, FaUsers, FaFilter } from 'react-icons/fa';

const SearchFlights = () => {
  const [flights] = useState(mockFlights);
  const [searchParams, setSearchParams] = useState({
    from: 'TUN',
    to: '',
    date: '',
    passengers: 1,
    class: 'Economy'
  });
  const [filteredFlights, setFilteredFlights] = useState(mockFlights);

  const handleSearch = (e) => {
    e.preventDefault();
    
    let filtered = [...flights];
    
    if (searchParams.from) {
      filtered = filtered.filter(flight => 
        flight.departure.code.includes(searchParams.from.toUpperCase()) ||
        flight.departure.city.toLowerCase().includes(searchParams.from.toLowerCase())
      );
    }
    
    if (searchParams.to) {
      filtered = filtered.filter(flight =>
        flight.arrival.code.includes(searchParams.to.toUpperCase()) ||
        flight.arrival.city.toLowerCase().includes(searchParams.to.toLowerCase())
      );
    }
    
    if (searchParams.date) {
      filtered = filtered.filter(flight => flight.departure.date === searchParams.date);
    }
    
    setFilteredFlights(filtered);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Find Your Perfect Flight</h1>
      <p className="text-gray-600 mb-8">Search and compare flights across our network</p>

      {/* Search Form */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* From */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FaPlaneDeparture className="mr-2" />
                From
              </label>
              <input
                type="text"
                value={searchParams.from}
                onChange={(e) => setSearchParams({...searchParams, from: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="City or airport"
              />
            </div>

            {/* To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FaPlaneArrival className="mr-2" />
                To
              </label>
              <input
                type="text"
                value={searchParams.to}
                onChange={(e) => setSearchParams({...searchParams, to: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="City or airport"
              />
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FaCalendarAlt className="mr-2" />
                Date
              </label>
              <input
                type="date"
                value={searchParams.date}
                onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Passengers */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FaUsers className="mr-2" />
                Passengers
              </label>
              <select
                value={searchParams.passengers}
                onChange={(e) => setSearchParams({...searchParams, passengers: parseInt(e.target.value)})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {[1,2,3,4,5,6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'passenger' : 'passengers'}</option>
                ))}
              </select>
            </div>

            {/* Class */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <FaFilter className="mr-2" />
                Class
              </label>
              <select
                value={searchParams.class}
                onChange={(e) => setSearchParams({...searchParams, class: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Economy">Economy</option>
                <option value="Business">Business</option>
                <option value="First">First Class</option>
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center text-lg transition"
            >
              <FaSearch className="mr-3" />
              Search Flights
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Available Flights ({filteredFlights.length})
          </h2>
          <p className="text-gray-600">Sorted by: Lowest Price</p>
        </div>
        
        {filteredFlights.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow">
            <div className="text-5xl mb-4">✈️</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No flights found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        ) : (
          filteredFlights.map((flight) => (
            <div key={flight.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className="flex flex-col lg:flex-row justify-between">
                {/* Flight Details */}
                <div className="flex-1">
                  <div className="flex items-start mb-6">
                    <div className="bg-blue-100 p-3 rounded-lg mr-4">
                      <FaPlaneDeparture className="text-blue-600 text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        {flight.departure.city} ({flight.departure.code}) → {flight.arrival.city} ({flight.arrival.code})
                      </h3>
                      <p className="text-gray-600">{flight.airline} • Flight {flight.flightNumber}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-gray-500">Departure</p>
                      <p className="text-lg font-semibold">{flight.departure.time}</p>
                      <p className="text-sm text-gray-600">{flight.departure.date}</p>
                      <p className="text-xs text-gray-500">{flight.departure.airport} • Terminal {flight.departure.terminal}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500">Arrival</p>
                      <p className="text-lg font-semibold">{flight.arrival.time}</p>
                      <p className="text-sm text-gray-600">{flight.arrival.date}</p>
                      <p className="text-xs text-gray-500">{flight.arrival.airport} • Terminal {flight.arrival.terminal}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="text-lg font-semibold">{flight.duration}</p>
                      <p className="text-xs text-gray-500">Non-stop</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500">Aircraft</p>
                      <p className="text-lg font-semibold">{flight.aircraft}</p>
                      <p className="text-xs text-gray-500">{flight.seatsAvailable} seats available</p>
                    </div>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="lg:border-l lg:pl-6 mt-6 lg:mt-0">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">${flight.price}</div>
                    <p className="text-sm text-gray-600 mb-4">per passenger</p>
                    
                    <div className="space-y-2 mb-6">
                      {flight.classes.map((cls, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-600">{cls.name}</span>
                          <span className="font-medium">${cls.price}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      to={`/flight/${flight.id}`}
                      className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition text-center"
                    >
                      Select Flight
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SearchFlights;
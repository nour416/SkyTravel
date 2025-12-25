import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockFlights } from '../data/mockData';
import { FaPlane, FaClock, FaChair, FaSuitcase, FaWifi, FaUtensils, FaStar, FaMapMarkerAlt } from 'react-icons/fa';

const FlightDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const flight = mockFlights.find(f => f.id === id);

  if (!flight) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Flight not found</h2>
        <Link to="/search" className="text-blue-600 hover:text-blue-700">
          Return to flight search
        </Link>
      </div>
    );
  }

  const handleBookFlight = () => {
    navigate('/seat-selection', { state: { flight } });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Flight Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">{flight.departure.city} → {flight.arrival.city}</h1>
            <p className="text-blue-100">{flight.airline} • Flight {flight.flightNumber}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="text-4xl font-bold">${flight.price}</div>
            <p className="text-blue-100">Economy Class</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Flight Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Flight Schedule */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <FaPlane className="mr-3 text-blue-600" />
              Flight Schedule
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-r pr-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-500">Departure</p>
                  <p className="text-2xl font-bold text-gray-800">{flight.departure.time}</p>
                  <p className="text-gray-600">{flight.departure.date}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <FaMapMarkerAlt className="text-blue-600" />
                  <div>
                    <p className="font-medium">{flight.departure.airport}</p>
                    <p className="text-sm text-gray-600">Terminal {flight.departure.terminal} • Gate {flight.departure.gate}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="mb-4">
                  <p className="text-sm text-gray-500">Arrival</p>
                  <p className="text-2xl font-bold text-gray-800">{flight.arrival.time}</p>
                  <p className="text-gray-600">{flight.arrival.date}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <FaMapMarkerAlt className="text-green-600" />
                  <div>
                    <p className="font-medium">{flight.arrival.airport}</p>
                    <p className="text-sm text-gray-600">Terminal {flight.arrival.terminal} • Gate {flight.arrival.gate}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t">
              <div className="flex items-center justify-center space-x-6">
                <div className="text-center">
                  <FaClock className="text-blue-600 text-2xl mx-auto mb-2" />
                  <p className="text-lg font-semibold">{flight.duration}</p>
                  <p className="text-sm text-gray-600">Flight Duration</p>
                </div>
                <div className="text-center">
                  <FaChair className="text-blue-600 text-2xl mx-auto mb-2" />
                  <p className="text-lg font-semibold">{flight.seatsAvailable}</p>
                  <p className="text-sm text-gray-600">Seats Available</p>
                </div>
                <div className="text-center">
                  <FaSuitcase className="text-blue-600 text-2xl mx-auto mb-2" />
                  <p className="text-lg font-semibold">1x 23kg</p>
                  <p className="text-sm text-gray-600">Baggage Allowance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Aircraft & Amenities */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Aircraft & Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FaWifi className="text-blue-600 text-2xl mx-auto mb-3" />
                <p className="font-medium">WiFi Available</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FaUtensils className="text-blue-600 text-2xl mx-auto mb-3" />
                <p className="font-medium">Meal Service</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FaChair className="text-blue-600 text-2xl mx-auto mb-3" />
                <p className="font-medium">Extra Legroom</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <FaStar className="text-blue-600 text-2xl mx-auto mb-3" />
                <p className="font-medium">Entertainment</p>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-lg font-semibold text-gray-800">{flight.aircraft}</p>
              <p className="text-gray-600">Maximum comfort with modern seating configuration</p>
            </div>
          </div>
        </div>

        {/* Right Column - Booking */}
        <div className="space-y-6">
          {/* Price Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Price Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Passenger (1x)</span>
                <span className="font-medium">${flight.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-medium">$45</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Service Charge</span>
                <span className="font-medium">$15</span>
              </div>
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">${flight.price + 45 + 15}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Class Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Select Class</h3>
            <div className="space-y-4">
              {flight.classes.map((cls, index) => (
                <div key={index} className="border rounded-lg p-4 hover:border-blue-500 cursor-pointer">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{cls.name} Class</p>
                      <p className="text-sm text-gray-600">Baggage: {cls.baggage}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">${cls.price}</p>
                      <p className="text-sm text-gray-600">{cls.seats} seats left</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Book Button */}
          <button
            onClick={handleBookFlight}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition shadow-lg hover:shadow-xl"
          >
            Continue to Seat Selection
          </button>

          {/* Quick Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-bold text-blue-800 mb-3">Important Information</h4>
            <ul className="text-sm text-blue-700 space-y-2">
              <li>• Check-in opens 24 hours before departure</li>
              <li>• Boarding starts 45 minutes before departure</li>
              <li>• Passport required for international flights</li>
              <li>• Free cancellation within 24 hours</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;
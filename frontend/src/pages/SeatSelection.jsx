import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { seatMap } from '../data/mockData';
import { FaChair, FaArrowLeft, FaCheck, FaInfoCircle } from 'react-icons/fa';

const SeatSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const flight = location.state?.flight;
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedClass, setSelectedClass] = useState('Economy');

  if (!flight) {
    navigate('/search');
    return null;
  }

  const handleSeatClick = (seat) => {
    if (seat === ' ') return; // Skip aisle spaces
    
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seat));
    } else {
      if (selectedSeats.length < 4) {
        setSelectedSeats([...selectedSeats, seat]);
      }
    }
  };

  const getSeatStatus = (seat) => {
    if (seat === ' ') return 'aisle';
    if (selectedSeats.includes(seat)) return 'selected';
    if (Math.random() > 0.7) return 'occupied';
    return 'available';
  };

  const getSeatColor = (seat) => {
    const status = getSeatStatus(seat);
    switch (status) {
      case 'selected': return 'bg-blue-600 text-white';
      case 'occupied': return 'bg-gray-300 cursor-not-allowed';
      case 'available': return 'bg-gray-100 hover:bg-blue-100 text-gray-800';
      default: return 'bg-transparent';
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    navigate('/payment', { 
      state: { 
        flight, 
        seats: selectedSeats, 
        class: selectedClass,
        totalPrice: flight.price * selectedSeats.length
      }
    });
  };

  const seatClasses = [
    { name: 'Economy', price: flight.price, color: 'bg-gray-100' },
    { name: 'Business', price: flight.price * 1.8, color: 'bg-blue-100' },
    { name: 'First', price: flight.price * 2.5, color: 'bg-purple-100' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-4"
        >
          <FaArrowLeft className="mr-2" />
          Back to Flight Details
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Select Your Seats</h1>
        <p className="text-gray-600">Flight {flight.flightNumber}: {flight.departure.city} → {flight.arrival.city}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Seat Map */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-gray-800">Cabin Layout</h2>
              <div className="text-sm text-gray-600">
                Selected: {selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Seat Legend */}
            <div className="flex justify-center space-x-6 mb-8">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded mr-2"></div>
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-blue-600 rounded mr-2"></div>
                <span className="text-sm">Selected</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-gray-300 rounded mr-2"></div>
                <span className="text-sm">Occupied</span>
              </div>
            </div>

            {/* Aircraft Layout */}
            <div className="relative">
              {/* Cockpit */}
              <div className="w-32 h-8 bg-gray-800 rounded-t-lg mx-auto mb-4"></div>
              
              {/* Cabin */}
              <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-100">
                {/* Class Indicators */}
                <div className="flex justify-between mb-6">
                  <div className="text-center">
                    <div className="w-24 h-2 bg-blue-600 mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-blue-600">Business Class</span>
                  </div>
                  <div className="text-center">
                    <div className="w-64 h-2 bg-gray-600 mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-gray-600">Economy Class</span>
                  </div>
                </div>

                {/* Seat Grid */}
                <div className="space-y-4">
                  {seatMap.map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center items-center space-x-8">
                      <span className="w-8 text-center font-medium text-gray-600">
                        {rowIndex + 1}
                      </span>
                      <div className="flex space-x-4">
                        {row.map((seat, seatIndex) => (
                          <button
                            key={seatIndex}
                            onClick={() => handleSeatClick(seat)}
                            disabled={getSeatStatus(seat) === 'occupied' || seat === ' '}
                            className={`
                              w-10 h-10 flex items-center justify-center rounded-lg border
                              transition-all duration-200
                              ${getSeatColor(seat)}
                              ${getSeatStatus(seat) === 'available' ? 'hover:scale-110 hover:shadow-md' : ''}
                              ${seat === ' ' ? 'w-16' : ''}
                            `}
                          >
                            {seat === ' ' ? 'AISLE' : (
                              <>
                                <FaChair className={`${getSeatStatus(seat) === 'selected' ? 'text-white' : ''}`} />
                                <span className="text-xs ml-1">{seat.replace(/[0-9]/g, '')}</span>
                              </>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Exit Rows */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex justify-center space-x-12">
                    <div className="text-center">
                      <div className="w-24 h-1 bg-red-500 mx-auto mb-2"></div>
                      <span className="text-sm text-red-600 font-medium">Emergency Exit</span>
                    </div>
                    <div className="text-center">
                      <div className="w-24 h-1 bg-green-500 mx-auto mb-2"></div>
                      <span className="text-sm text-green-600 font-medium">Extra Legroom</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <FaInfoCircle className="text-blue-600 mt-1 mr-3" />
                <div>
                  <p className="text-sm text-blue-800">
                    • Select up to 4 seats<br/>
                    • Green seats have extra legroom (+$25)<br/>
                    • Seats near exits have additional space
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Selection Summary */}
        <div className="space-y-6">
          {/* Flight Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Flight Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Route</span>
                <span className="font-medium">{flight.departure.code} → {flight.arrival.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span className="font-medium">{flight.departure.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time</span>
                <span className="font-medium">{flight.departure.time} - {flight.arrival.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium">{flight.duration}</span>
              </div>
            </div>
          </div>

          {/* Class Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Select Travel Class</h3>
            <div className="space-y-3">
              {seatClasses.map((seatClass) => (
                <div
                  key={seatClass.name}
                  onClick={() => setSelectedClass(seatClass.name)}
                  className={`
                    border rounded-lg p-4 cursor-pointer transition
                    ${selectedClass === seatClass.name ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}
                  `}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{seatClass.name}</p>
                      <p className="text-sm text-gray-600">
                        {seatClass.name === 'Economy' ? 'Standard seating' : 
                         seatClass.name === 'Business' ? 'Priority boarding' : 'Luxury experience'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">${seatClass.price}</p>
                      {selectedClass === seatClass.name && (
                        <FaCheck className="text-green-500 ml-auto" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Seats */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Selected Seats</h3>
            {selectedSeats.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No seats selected yet</p>
            ) : (
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedSeats.map((seat, index) => (
                    <div
                      key={index}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"
                    >
                      <FaChair className="mr-2" />
                      {seat}
                      <button
                        onClick={() => setSelectedSeats(selectedSeats.filter(s => s !== seat))}
                        className="ml-3 text-sm hover:text-red-200"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Total seats: {selectedSeats.length}
                </p>
              </div>
            )}
          </div>

          {/* Price & Continue */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Seats ({selectedSeats.length}x)</span>
                <span className="font-medium">${flight.price * selectedSeats.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Class Upgrade</span>
                <span className="font-medium">
                  {selectedClass === 'Economy' ? '$0' : 
                   selectedClass === 'Business' ? `+$${(flight.price * 0.8 * selectedSeats.length).toFixed(0)}` : 
                   `+$${(flight.price * 1.5 * selectedSeats.length).toFixed(0)}`}
                </span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">
                    ${selectedClass === 'Economy' ? flight.price * selectedSeats.length :
                       selectedClass === 'Business' ? (flight.price * 1.8 * selectedSeats.length).toFixed(0) :
                       (flight.price * 2.5 * selectedSeats.length).toFixed(0)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              disabled={selectedSeats.length === 0}
              className={`
                w-full py-3 px-6 rounded-lg font-bold text-white
                flex items-center justify-center
                transition duration-300
                ${selectedSeats.length === 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
                }
              `}
            >
              <FaCheck className="mr-3" />
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
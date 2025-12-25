import { useLocation } from 'react-router-dom';
import { FaCheckCircle, FaDownload, FaPrint, FaEnvelope, FaQrcode, FaPlane, FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const Ticket = () => {
  const location = useLocation();
  const { flight, seats, bookingId, paymentSuccess } = location.state || {};

  if (!flight || !paymentSuccess) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">No booking found</h2>
        <a href="/search" className="text-blue-600 hover:text-blue-700">
          Book a flight
        </a>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = () => {
    alert('Ticket has been sent to your email!');
  };

  const handleDownload = () => {
    alert('Ticket downloaded as PDF!');
  };

  // Mock QR code - in real app, generate actual QR with booking data
  const qrCodeData = `SKYTRAVEL:${bookingId}:${flight.id}:${seats.join(',')}`;

  return (
    <div className="container mx-auto px-4 py-8 print:py-0">
      {/* Success Message */}
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-4 rounded-full">
            <FaCheckCircle className="text-green-600 text-4xl" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600">Your flight has been successfully booked</p>
        <p className="text-sm text-gray-500 mt-2">Booking ID: {bookingId}</p>
      </div>

      {/* Ticket Actions */}
      <div className="flex flex-wrap justify-center gap-4 mb-8 print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          <FaPrint className="mr-2" />
          Print Ticket
        </button>
        <button
          onClick={handleEmail}
          className="flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          <FaEnvelope className="mr-2" />
          Email Ticket
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
        >
          <FaDownload className="mr-2" />
          Download PDF
        </button>
      </div>

      {/* Main Ticket */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border-2 border-gray-200 overflow-hidden print:shadow-none print:border-2">
        {/* Ticket Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">SkyTravel Airlines</h2>
              <p className="text-blue-200">Electronic Boarding Pass</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">BOARDING PASS</div>
              <p className="text-blue-200">Booking Ref: {bookingId}</p>
            </div>
          </div>
        </div>

        {/* Ticket Body */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Flight Information */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Departure */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-500 mb-4">DEPARTURE</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-3xl font-bold text-gray-800">{flight.departure.time}</p>
                      <p className="text-gray-600">{flight.departure.date}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FaMapMarkerAlt className="text-blue-600" />
                      <div>
                        <p className="font-medium">{flight.departure.airport}</p>
                        <p className="text-sm text-gray-600">
                          {flight.departure.city} ({flight.departure.code})
                        </p>
                        <p className="text-sm text-gray-600">
                          Terminal {flight.departure.terminal} • Gate {flight.departure.gate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrival */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-500 mb-4">ARRIVAL</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-3xl font-bold text-gray-800">{flight.arrival.time}</p>
                      <p className="text-gray-600">{flight.arrival.date}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FaMapMarkerAlt className="text-green-600" />
                      <div>
                        <p className="font-medium">{flight.arrival.airport}</p>
                        <p className="text-sm text-gray-600">
                          {flight.arrival.city} ({flight.arrival.code})
                        </p>
                        <p className="text-sm text-gray-600">
                          Terminal {flight.arrival.terminal} • Gate {flight.arrival.gate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Flight Details */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-gray-500">Flight Number</p>
                    <p className="text-lg font-semibold">{flight.flightNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="text-lg font-semibold">{flight.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Aircraft</p>
                    <p className="text-lg font-semibold">{flight.aircraft}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Class</p>
                    <p className="text-lg font-semibold">Economy</p>
                  </div>
                </div>
              </div>

              {/* Passenger & Seat Info */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-4">PASSENGER INFORMATION</h4>
                  <div className="space-y-2">
                    <p className="text-lg font-medium">John Doe</p>
                    <p className="text-gray-600">Passport: A12345678</p>
                    <p className="text-gray-600">Email: john@example.com</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-4">SEAT ASSIGNMENT</h4>
                  <div className="flex flex-wrap gap-2">
                    {seats.map((seat, index) => (
                      <div
                        key={index}
                        className="bg-blue-600 text-white px-4 py-3 rounded-lg text-center"
                      >
                        <div className="text-2xl font-bold">{seat}</div>
                        <div className="text-sm">Seat {index + 1}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="border-l pl-8">
              <div className="sticky top-8">
                <div className="text-center mb-6">
                  <FaQrcode className="text-gray-400 text-4xl mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700">BOARDING QR CODE</h3>
                  <p className="text-sm text-gray-500">Scan at airport checkpoints</p>
                </div>

                {/* Mock QR Code */}
                <div className="bg-white border-4 border-gray-800 p-4 rounded-lg mb-6">
                  <div className="grid grid-cols-8 gap-1">
                    {[...Array(64)].map((_, i) => (
                      <div
                        key={i}
                        className={`
                          aspect-square rounded-sm
                          ${Math.random() > 0.4 ? 'bg-black' : 'bg-white'}
                          ${i % 8 === 0 || i % 8 === 7 || i < 8 || i >= 56 ? 'border border-gray-300' : ''}
                        `}
                      />
                    ))}
                  </div>
                  <div className="text-center mt-4">
                    <p className="font-mono text-sm">{qrCodeData.substring(0, 16)}</p>
                    <p className="font-mono text-sm">{qrCodeData.substring(16, 32)}</p>
                  </div>
                </div>

                {/* Boarding Instructions */}
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <FaClock className="text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Boarding Time</p>
                      <p className="text-sm text-gray-600">45 minutes before departure</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <FaPlane className="text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Check-in Deadline</p>
                      <p className="text-sm text-gray-600">2 hours before departure</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <FaCalendarAlt className="text-blue-600 mt-1" />
                    <div>
                      <p className="font-medium">Baggage Drop</p>
                      <p className="text-sm text-gray-600">Open 3 hours before departure</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Footer */}
        <div className="bg-gray-50 border-t p-6">
          <div className="text-center text-gray-600 text-sm">
            <p className="mb-2">
              <strong>Important:</strong> Please arrive at the airport at least 2 hours before departure for international flights.
            </p>
            <p>
              Present this boarding pass along with valid photo ID at security checkpoints and boarding gate.
            </p>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="max-w-4xl mx-auto mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6 print:hidden">
        <h3 className="text-xl font-bold text-blue-800 mb-4">What's Next?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="text-3xl mb-3">📱</div>
            <h4 className="font-semibold text-blue-700 mb-2">Mobile Check-in</h4>
            <p className="text-sm text-blue-600">
              Check-in online 24 hours before departure
            </p>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl mb-3">🎒</div>
            <h4 className="font-semibold text-blue-700 mb-2">Baggage Information</h4>
            <p className="text-sm text-blue-600">
              1x 23kg checked baggage included
            </p>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl mb-3">📧</div>
            <h4 className="font-semibold text-blue-700 mb-2">Flight Updates</h4>
            <p className="text-sm text-blue-600">
              We'll notify you of any changes
            </p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .print\\:hidden {
            display: none !important;
          }
          body {
            background: white !important;
          }
          .container {
            max-width: 100% !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Ticket;
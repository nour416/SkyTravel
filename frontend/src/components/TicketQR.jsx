const TicketQR = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold mb-2">Your Boarding Pass</h3>
        <p className="text-gray-600">Scan at the airport</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center">
        {/* Flight Info */}
        <div className="flex-1">
          <div className="mb-4">
            <p className="text-sm text-gray-500">Flight</p>
            <p className="text-lg font-bold">ST-101</p>
          </div>
          <div className="mb-4">
            <p className="text-sm text-gray-500">From → To</p>
            <p className="text-lg font-bold">TUN → CDG</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Time</p>
            <p className="text-lg font-bold">08:00 AM</p>
          </div>
        </div>
        
        {/* QR Code Image */}
        <div className="mt-4 md:mt-0">
          <img 
            src="/src/assets/images/qr-code.png" 
            alt="Boarding QR Code"
            className="w-48 h-48 border-4 border-gray-800 p-2"
          />
          <p className="text-xs text-gray-500 mt-2 text-center">Scan to board</p>
        </div>
      </div>
    </div>
  );
};

export default TicketQR;
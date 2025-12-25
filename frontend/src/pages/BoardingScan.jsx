import { useState } from 'react';
import { FaQrcode, FaCheckCircle, FaTimesCircle, FaUser, FaPlane, FaSearch } from 'react-icons/fa';

const BoardingScan = () => {
  const [scanResult, setScanResult] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [passengerList] = useState([
    { id: 'P001', name: 'John Smith', seat: '15A', status: 'Checked In', boardingPass: 'ST101-15A' },
    { id: 'P002', name: 'Sarah Johnson', seat: '15B', status: 'Checked In', boardingPass: 'ST101-15B' },
    { id: 'P003', name: 'Mike Wilson', seat: '8C', status: 'Not Checked In', boardingPass: 'ST102-8C' },
    { id: 'P004', name: 'Emma Davis', seat: '12D', status: 'Boarded', boardingPass: 'ST103-12D' },
    { id: 'P005', name: 'Robert Brown', seat: '12E', status: 'Checked In', boardingPass: 'ST103-12E' },
  ]);

  const flightInfo = {
    number: 'ST101',
    route: 'TUN → CDG',
    departure: '08:00',
    gate: 'A12',
    status: 'Boarding',
    totalPassengers: 180,
    boarded: 156
  };

  const handleScan = () => {
    // Simulate scanning a QR code
    const mockScan = {
      passenger: 'John Smith',
      seat: '15A',
      boardingPass: 'ST101-15A',
      status: 'Checked In',
      scanTime: new Date().toLocaleTimeString(),
      valid: Math.random() > 0.1 // 90% success rate
    };
    
    setScanResult(mockScan);
  };

  const handleManualCheck = (passengerId) => {
    const passenger = passengerList.find(p => p.id === passengerId);
    if (passenger) {
      setScanResult({
        passenger: passenger.name,
        seat: passenger.seat,
        boardingPass: passenger.boardingPass,
        status: passenger.status,
        scanTime: new Date().toLocaleTimeString(),
        valid: true
      });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Boarded': return 'bg-green-100 text-green-800';
      case 'Checked In': return 'bg-blue-100 text-blue-800';
      case 'Not Checked In': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPassengers = passengerList.filter(passenger =>
    passenger.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    passenger.seat.toLowerCase().includes(searchTerm.toLowerCase()) ||
    passenger.boardingPass.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Boarding Management</h1>
        <p className="text-gray-600">Flight {flightInfo.number} - {flightInfo.route}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Scanner */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center">
                <FaQrcode className="mr-3 text-blue-600" />
                QR Code Scanner
              </h2>
              <div className="text-right">
                <p className="text-sm text-gray-600">Gate: {flightInfo.gate}</p>
                <p className="text-sm text-gray-600">Status: {flightInfo.status}</p>
              </div>
            </div>

            {/* Scanner Simulation */}
            <div className="text-center mb-8">
              <div 
                className="mx-auto w-64 h-64 bg-gradient-to-br from-blue-100 to-gray-100 border-4 border-dashed border-blue-300 rounded-2xl flex items-center justify-center cursor-pointer hover:border-blue-400 transition"
                onClick={handleScan}
              >
                {scanResult ? (
                  <div className="text-center p-4">
                    <div className={`text-5xl mb-4 ${scanResult.valid ? 'text-green-500' : 'text-red-500'}`}>
                      {scanResult.valid ? <FaCheckCircle /> : <FaTimesCircle />}
                    </div>
                    <p className="font-bold text-lg">{scanResult.valid ? 'VALID' : 'INVALID'}</p>
                  </div>
                ) : (
                  <div className="text-center p-4">
                    <FaQrcode className="text-blue-400 text-6xl mx-auto mb-4" />
                    <p className="text-blue-600 font-medium">Click to simulate scan</p>
                    <p className="text-gray-500 text-sm mt-2">or use manual check below</p>
                  </div>
                )}
              </div>
              
              <button
                onClick={handleScan}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg"
              >
                Simulate QR Scan
              </button>
            </div>

            {/* Scan Result */}
            {scanResult && (
              <div className={`border rounded-xl p-6 ${scanResult.valid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold flex items-center">
                      {scanResult.valid ? <FaCheckCircle className="text-green-500 mr-2" /> : <FaTimesCircle className="text-red-500 mr-2" />}
                      Scan Result
                    </h3>
                    <p className="text-sm text-gray-600">Scanned at {scanResult.scanTime}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${scanResult.valid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {scanResult.valid ? 'APPROVED' : 'REJECTED'}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Passenger</p>
                    <p className="font-medium">{scanResult.passenger}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Seat</p>
                    <p className="font-medium">{scanResult.seat}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Boarding Pass</p>
                    <p className="font-mono">{scanResult.boardingPass}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <span className={`px-2 py-1 rounded text-xs ${getStatusColor(scanResult.status)}`}>
                      {scanResult.status}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Passenger Search */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Passenger Lookup</h2>
            
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name, seat, or boarding pass..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Passenger</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seat</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Boarding Pass</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPassengers.map((passenger) => (
                    <tr key={passenger.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <FaUser className="text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium">{passenger.name}</p>
                            <p className="text-xs text-gray-500">ID: {passenger.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-mono bg-gray-100 px-3 py-1 rounded-lg">
                          {passenger.seat}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm">{passenger.boardingPass}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(passenger.status)}`}>
                          {passenger.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleManualCheck(passenger.id)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          Check In
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column - Flight Info & Stats */}
        <div className="space-y-6">
          {/* Flight Info Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <FaPlane className="mr-3 text-blue-600" />
              Flight Information
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Flight Number</span>
                <span className="font-medium">{flightInfo.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Route</span>
                <span className="font-medium">{flightInfo.route}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Departure</span>
                <span className="font-medium">{flightInfo.departure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Gate</span>
                <span className="font-medium">{flightInfo.gate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <span className="font-medium text-blue-600">{flightInfo.status}</span>
              </div>
            </div>
          </div>

          {/* Boarding Progress */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Boarding Progress</h2>
            
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-600">Boarded Passengers</span>
                <span className="text-sm font-medium">{flightInfo.boarded} / {flightInfo.totalPassengers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-green-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${(flightInfo.boarded / flightInfo.totalPassengers) * 100}%` }}
                ></div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-2">
                {Math.round((flightInfo.boarded / flightInfo.totalPassengers) * 100)}% Complete
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Checked In</span>
                <span className="font-medium">168</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Boarded</span>
                <span className="font-medium">{flightInfo.boarded}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pending</span>
                <span className="font-medium">{flightInfo.totalPassengers - flightInfo.boarded}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
            
            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg">
                Start Boarding
              </button>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg">
                Print Manifest
              </button>
              <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-3 px-4 rounded-lg">
                Announce Boarding
              </button>
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg">
                Emergency Alert
              </button>
            </div>
          </div>

          {/* Boarding Groups */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Boarding Groups</h2>
            
            <div className="space-y-4">
              {[
                { group: 'Group 1', status: 'Boarding', passengers: 24 },
                { group: 'Group 2', status: 'Next', passengers: 48 },
                { group: 'Group 3', status: 'Waiting', passengers: 56 },
                { group: 'Group 4', status: 'Waiting', passengers: 52 }
              ].map((group, index) => (
                <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{group.group}</p>
                    <p className="text-sm text-gray-600">{group.passengers} passengers</p>
                  </div>
                  <span className={`
                    px-3 py-1 rounded-full text-sm font-medium
                    ${group.status === 'Boarding' ? 'bg-green-100 text-green-800' :
                      group.status === 'Next' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'}
                  `}>
                    {group.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardingScan;
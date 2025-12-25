import { useState } from 'react';
import { FaChartBar, FaChartLine, FaChartPie, FaDollarSign, FaUsers, FaPlane } from 'react-icons/fa';

const Statistics = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [chartType, setChartType] = useState('revenue');

  const statisticsData = {
    revenue: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [45000, 52000, 48000, 61000, 58000, 73000]
    },
    passengers: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [1245, 1560, 1420, 1780, 1650, 1950]
    },
    flights: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [45, 52, 48, 56, 53, 62]
    },
    occupancy: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      data: [78, 82, 75, 85, 80, 88]
    }
  };

  const popularRoutes = [
    { route: 'TUN → CDG', bookings: 245, revenue: 110250 },
    { route: 'TUN → MAD', bookings: 189, revenue: 60480 },
    { route: 'TUN → IST', bookings: 156, revenue: 43680 },
    { route: 'TUN → LHR', bookings: 134, revenue: 61640 },
    { route: 'TUN → FRA', bookings: 112, revenue: 56000 }
  ];

  const getChartData = () => {
    return statisticsData[chartType];
  };

  const getMaxValue = () => {
    const data = statisticsData[chartType].data;
    return Math.max(...data);
  };

  const getChartIcon = () => {
    switch (chartType) {
      case 'revenue': return <FaDollarSign className="text-green-600" />;
      case 'passengers': return <FaUsers className="text-blue-600" />;
      case 'flights': return <FaPlane className="text-purple-600" />;
      case 'occupancy': return <FaChartPie className="text-orange-600" />;
      default: return <FaChartLine className="text-gray-600" />;
    }
  };

  const formatNumber = (num) => {
    if (chartType === 'revenue') return `$${num.toLocaleString()}`;
    if (chartType === 'occupancy') return `${num}%`;
    return num.toLocaleString();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Statistics & Analytics</h1>
        <p className="text-gray-600">Comprehensive insights into airline performance</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div className="flex space-x-4">
          {['revenue', 'passengers', 'flights', 'occupancy'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`
                px-4 py-2 rounded-lg font-medium capitalize
                ${chartType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="flex space-x-2">
          {['week', 'month', 'quarter', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`
                px-4 py-2 rounded-lg font-medium capitalize
                ${timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  {getChartIcon()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800 capitalize">{chartType} Statistics</h2>
                  <p className="text-gray-600">Last 6 months performance</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-800">
                  {formatNumber(getMaxValue())}
                </p>
                <p className="text-sm text-green-600">Peak value</p>
              </div>
            </div>

            {/* Chart Visualization */}
            <div className="mt-8">
              <div className="flex items-end h-64 space-x-4">
                {getChartData().data.map((value, index) => {
                  const percentage = (value / getMaxValue()) * 100;
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center">
                      <div className="text-center mb-2">
                        <p className="font-medium">{formatNumber(value)}</p>
                        <p className="text-xs text-gray-500">{getChartData().labels[index]}</p>
                      </div>
                      <div
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          chartType === 'revenue' ? 'bg-green-500' :
                          chartType === 'passengers' ? 'bg-blue-500' :
                          chartType === 'flights' ? 'bg-purple-500' : 'bg-orange-500'
                        }`}
                        style={{ height: `${percentage}%` }}
                      ></div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chart Legend */}
            <div className="mt-8 pt-6 border-t">
              <div className="flex justify-center space-x-8">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Revenue</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Passengers</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-purple-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Flights</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-orange-500 rounded mr-2"></div>
                  <span className="text-sm text-gray-600">Occupancy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-6">Key Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <FaDollarSign className="text-green-600 mr-3" />
                  <div>
                    <p className="font-medium">Avg. Revenue/Flight</p>
                    <p className="text-sm text-gray-600">Last {timeRange}</p>
                  </div>
                </div>
                <p className="text-xl font-bold">$8,450</p>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <FaUsers className="text-blue-600 mr-3" />
                  <div>
                    <p className="font-medium">Avg. Passengers/Flight</p>
                    <p className="text-sm text-gray-600">Last {timeRange}</p>
                  </div>
                </div>
                <p className="text-xl font-bold">142</p>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <FaChartBar className="text-purple-600 mr-3" />
                  <div>
                    <p className="font-medium">Occupancy Rate</p>
                    <p className="text-sm text-gray-600">Last {timeRange}</p>
                  </div>
                </div>
                <p className="text-xl font-bold">78.5%</p>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <FaPlane className="text-orange-600 mr-3" />
                  <div>
                    <p className="font-medium">On-time Performance</p>
                    <p className="text-sm text-gray-600">Last {timeRange}</p>
                  </div>
                </div>
                <p className="text-xl font-bold">92.3%</p>
              </div>
            </div>
          </div>

          {/* Time Range Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-6">
              {timeRange.charAt(0).toUpperCase() + timeRange.slice(1)} Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Revenue</span>
                <span className="font-medium">$73,000</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Passengers</span>
                <span className="font-medium">1,950</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Flights Operated</span>
                <span className="font-medium">62</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg. Occupancy</span>
                <span className="font-medium">88%</span>
              </div>
              <div className="border-t pt-3 mt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Growth</span>
                  <span className="text-green-600">+12.5%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div className="mt-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Most Popular Routes</h2>
            <span className="text-gray-600">Top 5 by bookings</span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg. Occupancy</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {popularRoutes.map((route, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <FaPlane className="text-gray-400 mr-3" />
                        <span className="font-medium">{route.route}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium">{route.bookings}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium">${route.revenue.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${Math.min(95, 70 + Math.random() * 25)}%` }}
                          ></div>
                        </div>
                        <span>{Math.round(70 + Math.random() * 25)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-medium ${Math.random() > 0.3 ? 'text-green-600' : 'text-red-600'}`}>
                        {Math.random() > 0.3 ? '+' : ''}{Math.round(Math.random() * 20)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="mt-8 flex justify-end space-x-4">
        <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
          Export as PDF
        </button>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Generate Report
        </button>
      </div>
    </div>
  );
};

export default Statistics;
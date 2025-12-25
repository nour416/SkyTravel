import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCreditCard, FaLock, FaCheckCircle, FaShieldAlt, FaCalendarAlt, FaUser } from 'react-icons/fa';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight, seats, totalPrice } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });
  const [processing, setProcessing] = useState(false);

  if (!flight || !seats) {
    navigate('/search');
    return null;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setProcessing(false);
    navigate('/ticket', { 
      state: { 
        flight, 
        seats, 
        totalPrice,
        paymentSuccess: true,
        bookingId: `ST${Date.now()}` 
      }
    });
  };

  const finalPrice = totalPrice + 60; // Adding taxes and fees

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 -z-10"></div>
          {['Flight', 'Seats', 'Payment', 'Confirmation'].map((step, index) => (
            <div key={index} className="text-center">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center mb-2 mx-auto
                ${index < 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}
              `}>
                {index + 1}
              </div>
              <span className="text-sm font-medium">{step}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Details</h2>

              {/* Payment Methods */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Select Payment Method</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['card', 'paypal', 'applepay', 'bank'].map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`
                        py-3 px-4 rounded-lg border flex items-center justify-center
                        transition
                        ${paymentMethod === method 
                          ? 'border-blue-500 bg-blue-50 text-blue-600' 
                          : 'border-gray-300 hover:border-blue-300'
                        }
                      `}
                    >
                      <FaCreditCard className="mr-2" />
                      {method === 'card' ? 'Credit Card' :
                       method === 'paypal' ? 'PayPal' :
                       method === 'applepay' ? 'Apple Pay' : 'Bank Transfer'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Card Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaCreditCard className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({
                          ...formData,
                          cardNumber: formatCardNumber(e.target.value)
                        })}
                        maxLength="19"
                        placeholder="1234 5678 9012 3456"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Card Holder Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Holder Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FaUser className="text-gray-400" />
                      </div>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {/* Expiry Date */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FaCalendarAlt className="text-gray-400" />
                        </div>
                        <input
                          type="text"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, '');
                            if (value.length >= 2) {
                              value = value.substring(0, 2) + '/' + value.substring(2, 4);
                            }
                            setFormData({...formData, expiryDate: value});
                          }}
                          placeholder="MM/YY"
                          maxLength="5"
                          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>

                    {/* CVV */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FaLock className="text-gray-400" />
                        </div>
                        <input
                          type="password"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          placeholder="123"
                          maxLength="4"
                          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Save Card */}
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="saveCard"
                      checked={formData.saveCard}
                      onChange={handleChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label className="ml-2 text-sm text-gray-700">
                      Save card details for future payments
                    </label>
                  </div>

                  {/* Security Badge */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <FaShieldAlt className="text-green-600 text-2xl mr-3" />
                      <div>
                        <p className="font-medium text-green-800">Secure Payment</p>
                        <p className="text-sm text-green-700">
                          Your payment information is encrypted and secure
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl text-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {processing ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        Processing Payment...
                      </>
                    ) : (
                      <>
                        <FaCheckCircle className="mr-3" />
                        Complete Payment
                      </>
                    )}
                  </button>
                </form>
              )}

              {/* Alternative Methods */}
              {paymentMethod !== 'card' && (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">💳</div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-4">
                    {paymentMethod === 'paypal' ? 'PayPal Payment' :
                     paymentMethod === 'applepay' ? 'Apple Pay' : 'Bank Transfer'}
                  </h3>
                  <p className="text-gray-600 mb-8">
                    You will be redirected to complete your payment securely
                  </p>
                  <button
                    onClick={handleSubmit}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg"
                  >
                    Continue with {paymentMethod === 'paypal' ? 'PayPal' :
                                 paymentMethod === 'applepay' ? 'Apple Pay' : 'Bank Transfer'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>
              
              <div className="space-y-4">
                {/* Flight Info */}
                <div className="pb-4 border-b">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{flight.departure.code} → {flight.arrival.code}</span>
                    <span className="font-bold">${totalPrice}</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {flight.departure.date} • {flight.departure.time}
                  </p>
                  <p className="text-sm text-gray-600">
                    Seats: {seats.join(', ')}
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Base Fare</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taxes & Fees</span>
                    <span>$45</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Charge</span>
                    <span>$15</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-blue-600">${finalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-bold text-blue-800 mb-4 flex items-center">
                <FaShieldAlt className="mr-2" />
                100% Secure Booking
              </h4>
              <ul className="text-sm text-blue-700 space-y-2">
                <li>• SSL encrypted payment</li>
                <li>• No booking fees</li>
                <li>• Instant confirmation</li>
                <li>• 24/7 customer support</li>
                <li>• Free cancellation within 24h</li>
              </ul>
            </div>

            {/* Help Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h4 className="font-bold text-gray-800 mb-3">Need Help?</h4>
              <p className="text-sm text-gray-600 mb-4">
                Our customer support team is available 24/7
              </p>
              <div className="text-sm">
                <p className="font-medium">📞 +216 70 123 456</p>
                <p className="text-gray-600">✉️ support@skytravel.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
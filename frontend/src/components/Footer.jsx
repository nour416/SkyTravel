import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <span className="text-blue-400">Sky</span>Travel
            </h3>
            <p className="text-gray-400 mb-6">
              Your trusted airline for national and international flights. 
              Experience seamless travel with our modern management system.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/search" className="text-gray-400 hover:text-white transition">Book Flight</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Flight Status</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Manage Booking</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Check-in Online</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Flight Booking</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Hotel Reservation</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Car Rental</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">Travel Insurance</a></li>
              <li><a href="/" className="text-gray-400 hover:text-white transition">VIP Lounge</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <FaPhone className="text-blue-400" />
                <span className="text-gray-400">+216 70 123 456</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-400" />
                <span className="text-gray-400">contact@skytravel.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-blue-400" />
                <span className="text-gray-400">Tunis, Tunisia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} SkyTravel Airline Management System. All rights reserved.
            <span className="block mt-2 text-sm">Academic Project - 3 GLSI 2</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
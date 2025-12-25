import { Link } from 'react-router-dom';
import { FaSearch, FaPlane, FaShieldAlt, FaClock } from 'react-icons/fa';

const Home = () => {
  const features = [
    {
      icon: <FaPlane />,
      title: 'Modern Fleet',
      desc: 'Latest aircraft for maximum comfort',
      img: 'airplane.jpg'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Safe & Secure',
      desc: 'Your safety is our priority',
      img: 'passengers.jpg'
    },
    {
      icon: <FaClock />,
      title: 'On Time',
      desc: '95% on-time departure rate',
      img: 'dashboard.jpg'
    },
    {
      icon: <FaSearch />,
      title: 'Easy Booking',
      desc: 'Book in 3 minutes or less',
      img: 'airport-bg.jpg'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative h-[500px] bg-cover bg-center"
        style={{ backgroundImage: 'url(/src/assets/images/airport-bg.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-700/70"></div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-6">
              Fly Smart with <span className="text-blue-300">SkyTravel</span>
            </h1>
            <p className="text-xl mb-8">
              Experience modern air travel with our comprehensive airline management system.
              Book flights, manage reservations, and streamline operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/search" 
                className="bg-white text-blue-700 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-100 flex items-center justify-center"
              >
                <FaSearch className="mr-3" />
                Find Flights
              </Link>
              <Link 
                to="/register" 
                className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-white hover:text-blue-700"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Travelers Choose Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="mb-4 overflow-hidden rounded-xl">
                  <img 
                    src={`/src/assets/images/${feature.img}`}
                    alt={feature.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <div className="text-blue-600">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <p className="text-blue-200">Happy Passengers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-blue-200">Flights Monthly</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <p className="text-blue-200">On-time Rate</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-blue-200">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Travel?</h2>
          <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied passengers. Book your next flight in minutes.
          </p>
          <Link 
            to="/register" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
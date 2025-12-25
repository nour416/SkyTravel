import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext.js';
import { Link, useNavigate } from 'react-router-dom';

const MyReservations = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    fetch(`http://localhost:5000/api/reservations?username=${user.username}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setReservations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user.username, token, navigate]);

  if (loading) return <p>Chargement des réservations...</p>;

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h2 className="text-2xl md:text-3xl mb-6 font-bold">Mes Réservations</h2>
      {reservations.length === 0 ? (
        <p>Aucune réservation trouvée.</p>
      ) : (
        <ul className="space-y-4">
          {reservations.map(res => (
            <li key={res.id} className="bg-white p-4 rounded shadow hover:shadow-md transition">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">ID: {res.id}</p>
                  <p>Vol: {res.flightId}</p>
                  <p>Siège: {res.seat}</p>
                  <p>Status: <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    res.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                    res.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>{res.status}</span></p>
                </div>
                <Link 
                  to={`/ticket/${res.id}`} 
                  className="text-blue-500 hover:underline font-medium"
                >
                  Voir Billet →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyReservations;

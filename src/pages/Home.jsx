import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">🍽️ FoodHub</h1>
        <p className="text-xl text-gray-600 mb-8">Delicious food delivered to your doorstep</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/login"><Button>Login</Button></Link>
          <Link to="/register"><Button variant="accent">Register</Button></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { icon: '🚚', title: 'Fast Delivery', desc: 'Get your food in 30 minutes' },
            { icon: '🍕', title: 'Quality Food', desc: 'Fresh ingredients and authentic flavors' },
            { icon: '💳', title: 'Easy Payment', desc: 'Multiple payment options' }
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
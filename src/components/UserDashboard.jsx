import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Layout } from './Layout';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export const UserDashboard = () => {
  const { currentUser, data, placeOrder } = useApp();
  const [activeTab, setActiveTab] = useState('browse');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);

  const userOrders = data.orders.filter(order => order.userId === currentUser.id);

  const getStatusColor = (status) => {
    const colors = { pending: 'bg-yellow-100 text-yellow-800', confirmed: 'bg-blue-100 text-blue-800', completed: 'bg-green-100 text-green-800' };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const OrderForm = ({ food, onSubmit }) => {
    const [quantity, setQuantity] = useState(1);
    return (
      <div>
        <div className="text-center mb-6">
          <div className="text-4xl mb-4">{food.image}</div>
          <h3 className="text-xl font-semibold mb-2">{food.name}</h3>
          <p className="text-gray-600 mb-2">{food.restaurant}</p>
          <p className="text-green-600 font-bold text-lg">₹{food.price} each</p>
        </div>
        <div className="flex items-center justify-center gap-4 mb-6">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300">-</button>
          <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300">+</button>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <div className="flex justify-between items-center text-lg font-semibold">
            <span>Total:</span>
            <span className="text-green-600">₹{food.price * quantity}</span>
          </div>
        </div>
        <Button variant="accent" onClick={() => onSubmit(food, quantity)} className="w-full">Place Order</Button>
      </div>
    );
  };

  return (
    <Layout title="FoodHub">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="flex border-b">
            {[
              { id: 'browse', label: 'Browse Food', icon: '🍽️' },
              { id: 'orders', label: 'My Orders', icon: '📋' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-4 font-medium ${activeTab === tab.id ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-600'}`}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'browse' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Browse Food</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.foods.map(food => (
                    <div key={food.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow text-center">
                      <div className="text-4xl mb-4">{food.image}</div>
                      <h3 className="text-lg font-semibold mb-2">{food.name}</h3>
                      <p className="text-gray-600 mb-2">{food.restaurant}</p>
                      <p className="text-green-600 font-bold text-xl mb-4">₹{food.price}</p>
                      <Button variant="accent" onClick={() => { setSelectedFood(food); setShowOrderModal(true); }} className="w-full">Order Now</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">My Orders</h2>
                {userOrders.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🍽️</div>
                    <p className="text-gray-600">No orders yet. Start browsing food!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map(order => (
                      <div key={order.id} className="bg-white border rounded-lg p-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold mb-2">Order #{order.id}</h3>
                            <p className="text-gray-600 mb-1">{order.foodName}</p>
                            <p className="text-sm text-gray-500 mb-2">Quantity: {order.quantity}</p>
                            <p className="text-green-600 font-bold">Total: ₹{order.total}</p>
                          </div>
                          <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>{order.status}</span>
                            <p className="text-xs text-gray-500 mt-2">{new Date(order.timestamp).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal isOpen={showOrderModal} onClose={() => setShowOrderModal(false)} title="Place Order">
        {selectedFood && <OrderForm food={selectedFood} onSubmit={(food, quantity) => { placeOrder({ userId: currentUser.id, userName: currentUser.username, foodId: food.id, foodName: food.name, quantity, total: food.price * quantity }); setShowOrderModal(false); }} />}
      </Modal>
    </Layout>
  );
};
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Layout } from './Layout';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export const AdminDashboard = () => {
  const { data, addUser, deleteUser, addRestaurant, addFood, deleteFood, updateOrderStatus } = useApp();
  const [activeTab, setActiveTab] = useState('users');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');

  const getStatusColor = (status) => {
    const colors = { pending: 'bg-yellow-100 text-yellow-800', confirmed: 'bg-blue-100 text-blue-800', completed: 'bg-green-100 text-green-800' };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const UserForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({ name: '', username: '', email: '', password: '', role: 'user' });
    return (
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
        <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Username" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-3 py-2 border rounded-lg">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <Button type="submit" className="w-full">Create User</Button>
      </form>
    );
  };

  const RestaurantForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({ name: '', cuisine: '', rating: 4.0, image: '🏪' });
    return (
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
        <input type="text" placeholder="Restaurant Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="text" placeholder="Cuisine Type" value={formData.cuisine} onChange={(e) => setFormData({...formData, cuisine: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="number" step="0.1" min="1" max="5" placeholder="Rating" value={formData.rating} onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})} className="w-full px-3 py-2 border rounded-lg" required />
        <Button type="submit" className="w-full">Create Restaurant</Button>
      </form>
    );
  };

  const FoodForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({ name: '', price: '', restaurantId: data.restaurants[0]?.id || '', restaurant: data.restaurants[0]?.name || '', image: '🍽️' });
    return (
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
        <input type="text" placeholder="Food Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border rounded-lg" required />
        <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})} className="w-full px-3 py-2 border rounded-lg" required />
        <select value={formData.restaurantId} onChange={(e) => { const restaurant = data.restaurants.find(r => r.id === parseInt(e.target.value)); setFormData({...formData, restaurantId: parseInt(e.target.value), restaurant: restaurant?.name || ''}); }} className="w-full px-3 py-2 border rounded-lg" required>
          {data.restaurants.map(restaurant => <option key={restaurant.id} value={restaurant.id}>{restaurant.name}</option>)}
        </select>
        <Button type="submit" className="w-full">Create Food</Button>
      </form>
    );
  };

  return (
    <Layout title="Admin Dashboard">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="flex border-b overflow-x-auto">
            {[
              { id: 'users', label: 'Users', icon: '👥' },
              { id: 'restaurants', label: 'Restaurants', icon: '🏪' },
              { id: 'foods', label: 'Foods', icon: '🍽️' },
              { id: 'orders', label: 'Orders', icon: '📋' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap ${activeTab === tab.id ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-600'}`}>
                <span>{tab.icon}</span>{tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'users' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Users Management</h2>
                  <Button onClick={() => { setModalType('user'); setShowModal(true); }}>Add User</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead><tr className="border-b"><th className="text-left py-3 px-4">Name</th><th className="text-left py-3 px-4">Username</th><th className="text-left py-3 px-4">Role</th><th className="text-left py-3 px-4">Actions</th></tr></thead>
                    <tbody>
                      {data.users.map(user => (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{user.name}</td>
                          <td className="py-3 px-4">{user.username}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs ${user.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{user.role}</span></td>
                          <td className="py-3 px-4"><button onClick={() => deleteUser(user.id)} className="text-red-600 hover:text-red-800">Delete</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'restaurants' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Restaurants</h2>
                  <Button onClick={() => { setModalType('restaurant'); setShowModal(true); }}>Add Restaurant</Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.restaurants.map(restaurant => (
                    <div key={restaurant.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow text-center">
                      <div className="text-4xl mb-4">{restaurant.image}</div>
                      <h3 className="text-lg font-semibold mb-2">{restaurant.name}</h3>
                      <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm">{restaurant.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'foods' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Foods</h2>
                  <Button onClick={() => { setModalType('food'); setShowModal(true); }}>Add Food</Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.foods.map(food => (
                    <div key={food.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow text-center">
                      <div className="text-4xl mb-4">{food.image}</div>
                      <h3 className="text-lg font-semibold mb-2">{food.name}</h3>
                      <p className="text-gray-600 mb-2">{food.restaurant}</p>
                      <p className="text-green-600 font-bold text-xl mb-4">₹{food.price}</p>
                      <Button variant="danger" onClick={() => deleteFood(food.id)}>Delete</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-xl font-semibold mb-6">Orders Management</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead><tr className="border-b"><th className="text-left py-3 px-4">Order ID</th><th className="text-left py-3 px-4">Customer</th><th className="text-left py-3 px-4">Food</th><th className="text-left py-3 px-4">Total</th><th className="text-left py-3 px-4">Status</th><th className="text-left py-3 px-4">Actions</th></tr></thead>
                    <tbody>
                      {data.orders.map(order => (
                        <tr key={order.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">#{order.id}</td>
                          <td className="py-3 px-4">{order.userName}</td>
                          <td className="py-3 px-4">{order.foodName}</td>
                          <td className="py-3 px-4">₹{order.total}</td>
                          <td className="py-3 px-4"><span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>{order.status}</span></td>
                          <td className="py-3 px-4">
                            <select value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)} className="border rounded px-2 py-1 text-sm">
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`Add ${modalType}`}>
        {modalType === 'user' && <UserForm onSubmit={(data) => { addUser(data); setShowModal(false); }} />}
        {modalType === 'restaurant' && <RestaurantForm onSubmit={(data) => { addRestaurant(data); setShowModal(false); }} />}
        {modalType === 'food' && <FoodForm onSubmit={(data) => { addFood(data); setShowModal(false); }} />}
      </Modal>
    </Layout>
  );
};
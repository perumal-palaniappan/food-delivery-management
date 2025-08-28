import { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('foodhub-data');
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem('foodhub-data', JSON.stringify(data));
  }, [data]);

  const login = (username, password) => {
    const user = data.users.find(u => u.username === username && u.password === password);
    if (user) { setCurrentUser(user); return true; }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const addUser = (userData) => setData(prev => ({ ...prev, users: [...prev.users, { id: Date.now(), ...userData }] }));
  const deleteUser = (id) => setData(prev => ({ ...prev, users: prev.users.filter(user => user.id !== id) }));
  const addRestaurant = (restaurantData) => setData(prev => ({ ...prev, restaurants: [...prev.restaurants, { id: Date.now(), ...restaurantData }] }));
  const addFood = (foodData) => setData(prev => ({ ...prev, foods: [...prev.foods, { id: Date.now(), ...foodData }] }));
  const deleteFood = (id) => setData(prev => ({ ...prev, foods: prev.foods.filter(food => food.id !== id) }));
  const placeOrder = (orderData) => setData(prev => ({ ...prev, orders: [...prev.orders, { id: Date.now(), ...orderData, status: 'pending', timestamp: new Date().toISOString() }] }));
  const updateOrderStatus = (id, status) => setData(prev => ({ ...prev, orders: prev.orders.map(order => order.id === id ? { ...order, status } : order) }));

  return (
    <AppContext.Provider value={{
      currentUser, data, login, logout, addUser, deleteUser, addRestaurant, addFood, deleteFood, placeOrder, updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};
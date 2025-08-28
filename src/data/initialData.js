export const initialData = {
  users: [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User', email: 'admin@foodhub.com' },
    { id: 2, username: 'user', password: 'user123', role: 'user', name: 'John Doe', email: 'john@example.com' },
    { id: 3, username: 'jayant123', password: 'jayant123', role: 'user', name: 'Jayant Kumar', email: 'jayant@example.com' }
  ],
  restaurants: [
    { id: 1, name: 'South Indian Delights', cuisine: 'South Indian', rating: 4.5, image: '🏪' },
    { id: 2, name: 'Pizza Corner', cuisine: 'Italian', rating: 4.2, image: '🍕' },
    { id: 3, name: 'Burger House', cuisine: 'American', rating: 4.3, image: '🍔' }
  ],
  foods: [
    { id: 1, name: 'Onion Dosa', price: 120, restaurantId: 1, restaurant: 'South Indian Delights', image: '🥞' },
    { id: 2, name: 'Margherita Pizza', price: 299, restaurantId: 2, restaurant: 'Pizza Corner', image: '🍕' },
    { id: 3, name: 'Chicken Burger', price: 199, restaurantId: 3, restaurant: 'Burger House', image: '🍔' },
    { id: 4, name: 'Masala Dosa', price: 100, restaurantId: 1, restaurant: 'South Indian Delights', image: '🥞' }
  ],
  orders: [
    { id: 1, userId: 3, userName: 'jayant123', foodId: 1, foodName: 'Onion Dosa', quantity: 2, total: 240, status: 'pending', timestamp: new Date().toISOString() }
  ]
};
import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import SearchBar from './SearchBar';
import MealList from './MealList';
import Cart from './Cart';
import Wishlist from './Wishlist';
import PaymentSuccess from './PaymentSuccess';
import './App.css';

const DEFAULT_MEALS = [
  { idMeal: '52772', strMeal: 'Chicken Handi', strMealThumb: 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg', strCategory: 'Chicken', strArea: 'Indian', strInstructions: 'Take a large pot...', strYoutube: 'https://www.youtube.com/watch?v=IO0issT0Rmc' },
  { idMeal: '52804', strMeal: 'Pancakes', strMealThumb: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg', strCategory: 'Dessert', strArea: 'American', strInstructions: 'Put the flour...', strYoutube: 'https://www.youtube.com/watch?v=LWuuCndtJr0' },
  { idMeal: '52844', strMeal: 'Lasagne', strMealThumb: 'https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg', strCategory: 'Pasta', strArea: 'Italian', strInstructions: 'Cook the lasagne...', strYoutube: 'https://www.youtube.com/watch?v=gfhfsBPt46s' },
  { idMeal: '52852', strMeal: 'Tuna Pasta', strMealThumb: 'https://www.themealdb.com/images/media/meals/ryspuw1511786688.jpg', strCategory: 'Pasta', strArea: 'Italian', strInstructions: 'Cook pasta...', strYoutube: 'https://www.youtube.com/watch?v=e52IL8zYmaE' },
  { idMeal: '52764', strMeal: 'Chicken Parmentier', strMealThumb: 'https://www.themealdb.com/images/media/meals/uwxqwy1483389553.jpg', strCategory: 'Chicken', strArea: 'French', strInstructions: 'Preheat the oven...', strYoutube: 'https://www.youtube.com/watch?v=tiG-xlmeyjg' },
  { idMeal: '52856', strMeal: 'Chicken Ham and Leek Pie', strMealThumb: 'https://www.themealdb.com/images/media/meals/xrrtss1511555269.jpg', strCategory: 'Chicken', strArea: 'British', strInstructions: 'Preheat the oven...', strYoutube: 'https://www.youtube.com/watch?v=xr-CpPE_lNk' },
  { idMeal: '52785', strMeal: 'Dal fry', strMealThumb: 'https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg', strCategory: 'Vegetarian', strArea: 'Indian', strInstructions: 'Wash and soak...', strYoutube: 'https://www.youtube.com/watch?v=J4D855Q9-jg' },
  { idMeal: '52893', strMeal: 'Beef and Oyster pie', strMealThumb: 'https://www.themealdb.com/images/media/meals/wrssvt1511556563.jpg', strCategory: 'Beef', strArea: 'British', strInstructions: 'Preheat the oven...', strYoutube: 'https://www.youtube.com/watch?v=ONX74yP6JnI' },
];

function App() {
  const [meals, setMeals] = useState(DEFAULT_MEALS);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [paymentReceipt, setPaymentReceipt] = useState(null);
  const [lastSearch, setLastSearch] = useState('');
  const [notification, setNotification] = useState(null);

  // PRE-WARM RAILWAY BACKEND + MYSQL ON PAGE MOUNT
  // Fires a silent GET so the server wakes up while the user is still browsing.
  useEffect(() => {
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
    if (!API_BASE_URL) return;

    fetch(`${API_BASE_URL}/api/payments/health`, {
      method: 'GET',
      cache: 'no-store',
    }).catch(() => {
      // Ignore errors — this is purely a background wake-up ping.
    });
  }, []);

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    const savedWishlist = localStorage.getItem('wishlistItems');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) {
      const parsed = JSON.parse(savedWishlist);
      const validWishlist = parsed.filter(id => DEFAULT_MEALS.some(meal => meal.idMeal === id));
      setWishlist(validWishlist);
    }
  }, []);

  useEffect(() => { localStorage.setItem('cartItems', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('wishlistItems', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const openWishlist = () => setIsWishlistOpen(true);
  const closeWishlist = () => setIsWishlistOpen(false);

  const addToCart = (meal) => {
    const price = getPriceForMeal(meal.idMeal);
    const existing = cart.find(item => item.id === meal.idMeal);
    if (existing) return;
    setCart([...cart, { id: meal.idMeal, name: meal.strMeal, image: meal.strMealThumb, price: price, category: meal.strCategory || 'N/A' }]);
    showNotification(`✅ ${meal.strMeal} added to cart!`);
  };

  const removeFromCart = (id) => {
    const item = cart.find(item => item.id === id);
    setCart(cart.filter(item => item.id !== id));
    if (item) showNotification(`🗑️ ${item.name} removed from cart`);
  };

  const toggleWishlist = (id) => {
    const meal = meals.find(m => m.idMeal === id);
    if (!meal) {
      setWishlist(wishlist.filter(item => item !== id));
      return;
    }
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter(item => item !== id));
      showNotification(`💔 ${meal.strMeal} removed from wishlist`);
    } else {
      setWishlist([...wishlist, id]);
      showNotification(`❤️ ${meal.strMeal} added to wishlist!`);
    }
  };

  const showNotification = (message) => setNotification(message);

  const getPriceForMeal = (id) => {
    let hash = 0;
    const str = String(id);
    for (let i = 0; i < str.length; i++) { hash = (hash << 5) - hash + str.charCodeAt(i); hash |= 0; }
    return 100 + (Math.abs(hash) % 401);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#212529' }}>
      {notification && (
        <div style={{ position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#28a745', color: 'white', padding: '12px 24px', borderRadius: '8px', zIndex: 99999, boxShadow: '0 4px 15px rgba(0,0,0,0.3)', fontSize: '1rem', fontWeight: 500 }}>
          {notification}
        </div>
      )}

      <Navbar cartCount={cart.length} wishlistCount={wishlist.length} onCartClick={openCart} onWishlistClick={openWishlist} />

      <div id="heading" className="container text-center">
        <div id="app-title">
          <h1>Master Your Kitchen</h1>
          <p className="tagline">Discover, cook, and save recipes like a pro</p>
          <i className="fas fa-paint-brush me-2"></i>Designed by Rasool
        </div>
      </div>

      <SearchBar setMeals={setMeals} setLastSearch={setLastSearch} />
      <div id="heading-text" className="mt-3 text-center"><h5>Masterpiece Recipes</h5></div>

      {paymentReceipt ? (
        <PaymentSuccess receipt={paymentReceipt} onContinue={() => { setPaymentReceipt(null); setCart([]); }} />
      ) : (
        <MealList meals={meals} cart={cart} wishlist={wishlist} addToCart={addToCart} toggleWishlist={toggleWishlist} getPriceForMeal={getPriceForMeal} />
      )}

      {cart.length > 0 && !paymentReceipt && (
        <div onClick={openCart} style={{ position: 'fixed', bottom: '30px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#28a745', color: 'white', padding: '14px 28px', borderRadius: '50px', boxShadow: '0 4px 20px rgba(40, 167, 69, 0.4)', cursor: 'pointer', zIndex: 9998, display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '1.2rem' }}>🛒</span>
          <span>{cart.length} item{cart.length > 1 ? 's' : ''} added to your cart</span>
          <span style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '2px 12px', borderRadius: '20px', fontSize: '0.85rem' }}>₹{cartTotal}</span>
          <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>▼</span>
        </div>
      )}

      <Cart open={isCartOpen} cart={cart} total={cartTotal} onClose={closeCart} removeFromCart={removeFromCart} onPaymentSuccess={(receiptData) => { closeCart(); setPaymentReceipt(receiptData); setCart([]); }} />
      <Wishlist open={isWishlistOpen} wishlist={wishlist} meals={meals} cart={cart} onClose={closeWishlist} addToCart={addToCart} toggleWishlist={toggleWishlist} getPriceForMeal={getPriceForMeal} />
    </div>
  );
}

export default App;
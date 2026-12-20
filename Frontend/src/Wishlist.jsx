import React from 'react';

function Wishlist({ open, wishlist, meals, cart, onClose, addToCart, toggleWishlist, getPriceForMeal }) {
  if (!open) return null;

  // Filter meals that are in wishlist
  const wishlistMeals = meals.filter(meal => wishlist.includes(meal.idMeal));

  console.log('Wishlist component - wishlist array:', wishlist);
  console.log('Wishlist component - wishlistMeals:', wishlistMeals);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#212529',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '90vh',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>
            ❤️ Wishlist ({wishlistMeals.length})
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '1.5rem',
              cursor: 'pointer',
              padding: '4px 8px',
            }}
          >
            ✕
          </button>
        </div>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 16px 0' }} />

        {wishlistMeals.length === 0 ? (
          <p style={{ color: '#aaa', textAlign: 'center', padding: '30px 0' }}>Your wishlist is empty. ❤️</p>
        ) : (
          <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
            {wishlistMeals.map((meal) => {
              const price = getPriceForMeal(meal.idMeal);
              const inCart = cart.some(item => item.id === meal.idMeal);

              return (
                <div
                  key={meal.idMeal}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '1rem' }}>{meal.strMeal}</div>
                    <div style={{ color: '#ffc107', fontWeight: 500, fontSize: '0.95rem' }}>₹{price}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {!inCart && (
                      <button
                        onClick={() => addToCart(meal)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#28a745',
                          cursor: 'pointer',
                          fontSize: '1.3rem',
                          padding: '4px 8px',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                        }}
                      >
                        🛒
                      </button>
                    )}
                    <button
                      onClick={() => toggleWishlist(meal.idMeal)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ff3044',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        padding: '4px 8px',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
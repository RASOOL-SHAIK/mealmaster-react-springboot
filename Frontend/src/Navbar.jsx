import React from 'react';

function Navbar({ cartCount, wishlistCount, onCartClick, onWishlistClick }) {
  return (
    <nav className="navbar navbar-dark bg-danger fixed-top" style={{ 
      boxShadow: 'rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset', 
      zIndex: 1060 
    }}>
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          <i className="fas fa-utensils me-2"></i>MealMaster
        </a>
        <div className="d-flex">
          {/* ===== WISHLIST BUTTON ===== */}
          <button 
            className="btn btn-outline-light me-2 position-relative" 
            type="button" 
            onClick={onWishlistClick}
            style={{ 
              border: '1px solid rgba(255,255,255,0.5)',
              borderRadius: '8px',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <i className="fas fa-heart" style={{ fontSize: '1.2rem' }}></i>
            <span style={{ fontSize: '0.9rem' }}>Wishlist</span>
            {wishlistCount > 0 && (
              <span 
                className="badge rounded-pill bg-danger"
                style={{ 
                  fontSize: '0.7rem', 
                  padding: '0.2rem 0.5rem',
                  fontWeight: 'bold',
                }}
              >
                {wishlistCount}
              </span>
            )}
          </button>

          {/* ===== CART BUTTON ===== */}
          <button 
            className="btn btn-outline-light me-2 position-relative" 
            type="button" 
            onClick={onCartClick}
            style={{ 
              border: '1px solid rgba(255,255,255,0.5)',
              borderRadius: '8px',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <i className="fas fa-shopping-cart" style={{ fontSize: '1.2rem' }}></i>
            <span style={{ fontSize: '0.9rem' }}>Cart</span>
            {cartCount > 0 && (
              <span 
                className="badge rounded-pill bg-warning text-dark"
                style={{ 
                  fontSize: '0.7rem', 
                  padding: '0.2rem 0.5rem',
                  fontWeight: 'bold',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
          
          <button className="navbar-toggler" type="button">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
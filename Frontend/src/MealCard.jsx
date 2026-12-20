import React, { useState } from 'react';

function MealCard({ meal, price, inCart, isFavourite, onAddToCart, onToggleFavourite }) {
  const [showDetails, setShowDetails] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    onToggleFavourite(meal.idMeal);
  };

  const imageUrl = imgError 
    ? 'https://via.placeholder.com/400x260/ff6b6b/ffffff?text=' + encodeURIComponent(meal.strMeal)
    : meal.strMealThumb;

  return (
    <div 
      className="card h-100" 
      style={{ 
        backgroundColor: '#dc3545',
        color: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: 'rgba(0, 0, 0, 0.35) 0px 6px 20px',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        cursor: 'default',
        width: '100%',
        border: 'none',
        minHeight: '420px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.03)';
        e.currentTarget.style.boxShadow = 'rgba(0, 0, 0, 0.5) 0px 10px 30px';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'rgba(0, 0, 0, 0.35) 0px 6px 20px';
      }}
    >
      {/* ===== WISHLIST HEART BUTTON ===== */}
      <button
        onClick={handleHeartClick}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          backgroundColor: 'rgba(0,0,0,0.5)',
          border: 'none',
          borderRadius: '50%',
          width: '38px',
          height: '38px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10,
          transition: 'all 0.2s ease',
          backdropFilter: 'blur(4px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.15)';
          e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.7)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)';
        }}
      >
        <span style={{ 
          fontSize: '22px',
          color: isFavourite ? '#000000' : '#ffffff',
          transition: 'color 0.2s ease',
          lineHeight: 1,
        }}>
          ❤️
        </span>
      </button>

      {/* ===== IMAGE ===== */}
      <div style={{ 
        padding: '12px 12px 8px 12px',
        flex: '1 1 auto',
        display: 'flex',
        alignItems: 'center',
      }}>
        <img 
          src={imageUrl} 
          className="card-img-top" 
          alt={meal.strMeal}
          style={{ 
            height: '260px', 
            width: '100%',
            objectFit: 'cover',
            borderRadius: '6px',
            display: 'block',
            backgroundColor: '#c0392b',
          }}
          onError={() => setImgError(true)}
        />
      </div>
      
      {/* ===== CONTENT ===== */}
      <div className="card-body d-flex flex-column" style={{ 
        padding: '8px 16px 16px 16px',
        flex: '0 0 auto',
      }}>
        <h5 className="card-title" style={{ 
          fontWeight: 700, 
          fontSize: '1.05rem', 
          marginBottom: '2px',
          color: 'white',
          letterSpacing: '0.3px',
        }}>
          {meal.strMeal}
        </h5>
        
        <p className="card-text" style={{ 
          fontSize: '1rem', 
          fontWeight: 600, 
          marginBottom: '10px',
          color: '#ffc107',
        }}>
          ₹{price}
        </p>
        
        <button
          className={`btn w-100`}
          onClick={onAddToCart}
          disabled={inCart}
          style={{
            fontWeight: 600,
            borderRadius: '6px',
            padding: '9px 0',
            border: 'none',
            fontSize: '0.9rem',
            marginBottom: '6px',
            cursor: inCart ? 'default' : 'pointer',
            backgroundColor: inCart ? '#28a745' : '#ffffff',
            color: inCart ? '#ffffff' : '#212529',
            transition: 'all 0.2s ease',
            letterSpacing: '0.3px',
          }}
        >
          {inCart ? '✅ Added to Cart' : 'Add to Cart'}
        </button>
        
        <button
          className="btn w-100"
          onClick={() => setShowDetails(!showDetails)}
          style={{
            fontWeight: 500,
            borderRadius: '6px',
            padding: '8px 0',
            border: '1.5px solid rgba(255,255,255,0.35)',
            backgroundColor: 'transparent',
            color: 'white',
            fontSize: '0.85rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            letterSpacing: '0.3px',
          }}
        >
          More Details
        </button>
        
        {showDetails && (
          <div className="mt-2 p-2" style={{ 
            background: 'rgba(0,0,0,0.25)', 
            borderRadius: '6px',
            textAlign: 'left',
            fontSize: '0.8rem',
          }}>
            <p className="mb-1"><strong>Category:</strong> {meal.strCategory || 'N/A'}</p>
            <p className="mb-1"><strong>Area:</strong> {meal.strArea || 'N/A'}</p>
            <p className="mb-0" style={{ maxHeight: '60px', overflow: 'auto', fontSize: '0.75rem' }}>
              {meal.strInstructions?.substring(0, 120)}...
            </p>
            
            {meal.strYoutube && (
              <a 
                href={meal.strYoutube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-sm mt-1"
                style={{ 
                  color: '#212529', 
                  fontWeight: 600,
                  backgroundColor: '#ffc107',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px 14px',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '0.75rem',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#e0a800';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#ffc107';
                }}
              >
                ▶ Watch Video
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MealCard;
import React from 'react';
import MealCard from './MealCard';

function MealList({ meals, cart, wishlist, addToCart, toggleWishlist, getPriceForMeal }) {
  if (!meals || meals.length === 0) {
    return (
      <div className="container text-center mt-5">
        <div className="row justify-content-center">
          <div className="col-md-12">
            <span className="display-1 d-block" style={{ fontSize: '4rem' }}>404</span>
            <div className="mb-4 lead">No meals found. Try searching for something else!</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: '1350px' }}>
      <div className="row justify-content-center g-4">
        {meals.map((meal) => {
          const price = getPriceForMeal(meal.idMeal);
          const inCart = cart.some(item => item.id === meal.idMeal);
          const isFavourite = wishlist.includes(meal.idMeal);

          return (
            <div className="col-6 col-sm-6 col-md-4 col-lg-3 d-flex" key={meal.idMeal}>
              <MealCard
                meal={meal}
                price={price}
                inCart={inCart}
                isFavourite={isFavourite}
                onAddToCart={() => addToCart(meal)}
                onToggleFavourite={() => toggleWishlist(meal.idMeal)}
              />
            </div>
          );
        })}
      </div> 
    </div>
  );
}

export default MealList;
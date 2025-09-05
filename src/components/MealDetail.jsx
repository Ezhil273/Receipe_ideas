import React from "react";

function MealDetail({ meal }) {
  if (!meal) return <div className="meal-detail"><p>Select a meal to see details</p></div>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient) ingredients.push(`${ingredient} - ${measure}`);
  }

  return (
    <div className="meal-detail">
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>Ingredients:</h3>
      <ul>{ingredients.map((item, i) => <li key={i}>{item}</li>)}</ul>
      <h3>Instructions:</h3>
      <p>{meal.strInstructions}</p>
      {meal.strYoutube && (
        <p>Video: <a href={meal.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a></p>
      )}
    </div>
  );
}

export default MealDetail;

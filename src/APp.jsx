import React, { useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import MealCard from "./components/MealCard.jsx";
import MealDetail from "./components/MealDetail.jsx";

function App() {
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const searchMeals = async (query) => {
    try {
      setHasSearched(true);
      setError("");
      setSelectedMeal(null);
      setMeals([]);

      if (!query.trim()) {
        setError("Please enter a meal name or ingredients.");
        return;
      }

      // 1️⃣ Try searching by meal name first
      const nameRes = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const nameData = await nameRes.json();

      if (nameData.meals) {
        setMeals(nameData.meals); // meal name found
        return;
      }

      // 2️⃣ If not found, treat as multiple ingredients
      const ingredients = query
        .split(",")
        .map((ing) => ing.trim().toLowerCase())
        .filter((ing) => ing !== "");

      let mealsByIngredient = [];

      for (const ingredient of ingredients) {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
        );
        const data = await res.json();
        if (!data.meals) {
          setMeals([]);
          setError(`No recipes found with "${ingredient}"`);
          return;
        }
        mealsByIngredient.push(data.meals);
      }

      // Find meals common to all ingredients
      const commonMeals = mealsByIngredient.reduce((a, b) =>
        a.filter((mealA) => b.some((mealB) => mealB.idMeal === mealA.idMeal))
      );

      if (commonMeals.length === 0) {
        setMeals([]);
        setError("No recipes found with all selected ingredients.");
      } else {
        setMeals(commonMeals);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  const loadMealDetails = async (id) => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
      );
      const data = await res.json();
      setSelectedMeal(data.meals[0]);
    } catch (err) {
      console.error(err);
      setError("Could not load meal details.");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🍲 Recipe Ideas</h1>
        <p>Find quick recipes based on meal name or ingredients</p>
      </header>

      <SearchBar onSearch={searchMeals} />

      {hasSearched && error && <p className="error">{error}</p>}

      <main className="main-content">
        <div className="meal-grid">
          {meals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              onClick={() => loadMealDetails(meal.idMeal)}
            />
          ))}
        </div>

        {selectedMeal && <MealDetail meal={selectedMeal} />}
      </main>
    </div>
  );
}

export default App;

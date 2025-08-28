import { useState } from "react";
import { fetchRecipes } from "../api/Recipe";
import { APP_ID, APP_KEY } from "../constant/constant";
import ItemCard from "../components/ItemCard";

const Home = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const searchRecipes = async () => {
    if (!query) {
      setMessage("Please enter a search term.");
      setRecipes([]);
      return;
    }

    setLoading(true);
    setMessage("");
    setRecipes([]);

    try {
      const results = await fetchRecipes(query, APP_ID, APP_KEY);

      if (results.length === 0) {
        setMessage("No recipes found. Try another search.");
      } else {
        setRecipes(results);
        // setQuery(""); // clear input
      }
    } catch (err) {
      setMessage(err,"Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Recipe Finder</h1>

      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter a recipe or food item"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchRecipes()}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={searchRecipes}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}
      {message && <p className="text-red-600">{message}</p>}

      <div className="grid gap-6 mt-6 w-full max-w-5xl sm:grid-cols-2 md:grid-cols-3">
        {recipes.map((item, index) => (
          <ItemCard key={index} recipe={item.recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home

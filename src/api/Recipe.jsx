export const fetchRecipes = async (query, appId, appKey) => {
  const url = `https://api.edamam.com/api/recipes/v2?type=public&q=${query}&app_id=${appId}&app_key=${appKey}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Network response was not ok");

  const data = await res.json();
  return data.hits;
};

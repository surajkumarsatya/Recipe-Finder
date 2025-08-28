const ItemCard = ({ recipe }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
      <img
        src={recipe.image}
        alt={recipe.label}
        className="rounded-xl w-full h-48 object-cover"
      />
      <h3 className="text-lg font-semibold mt-3">{recipe.label}</h3>
      <a
        href={recipe.url}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-3 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        View Recipe
      </a>
    </div>
  );
}

export default ItemCard

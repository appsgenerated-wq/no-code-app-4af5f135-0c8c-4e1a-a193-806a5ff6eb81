import React, { useEffect, useState } from 'react';

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe }) => {
  const [newRecipe, setNewRecipe] = useState({ title: '', description: '', ingredients: '', instructions: '', cookingTime: 30, photo: null });

  useEffect(() => {
    onLoadRecipes();
  }, [onLoadRecipes]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecipe({ ...newRecipe, [name]: value });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setNewRecipe({ ...newRecipe, photo: e.target.files[0] });
    }
  };

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    // Convert cookingTime to number before sending
    const recipeData = { ...newRecipe, cookingTime: parseInt(newRecipe.cookingTime, 10) };
    await onCreateRecipe(recipeData);
    setNewRecipe({ title: '', description: '', ingredients: '', instructions: '', cookingTime: 30, photo: null });
    e.target.reset(); // Reset form fields including file input
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">
              FlavorFusion Dashboard
            </h1>
            <div className="flex items-center space-x-4">
              <p className="text-gray-600 hidden sm:block">Welcome, <span className="font-semibold">{user.name}</span>!</p>
              <a 
                href="/admin" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
              >
                Admin
              </a>
              <button 
                onClick={onLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add a New Recipe</h2>
              <form onSubmit={handleCreateRecipe} className="space-y-4">
                <input type="text" name="title" placeholder="Recipe Title" value={newRecipe.title} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" required />
                <textarea name="description" placeholder="Description" value={newRecipe.description} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" rows="3"></textarea>
                <textarea name="ingredients" placeholder="Ingredients (one per line)" value={newRecipe.ingredients} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" rows="4" required></textarea>
                <textarea name="instructions" placeholder="Instructions" value={newRecipe.instructions} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" rows="5" required></textarea>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Cooking Time (minutes)</label>
                  <input type="number" name="cookingTime" value={newRecipe.cookingTime} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" min="1" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Recipe Photo</label>
                  <input type="file" name="photo" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition-colors">
                  Add Recipe
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Latest Recipes</h2>
              {recipes.length === 0 ? (
                <p className="text-gray-500">No recipes yet. Add your first one!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recipes.map(recipe => (
                    <div key={recipe.id} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      {recipe.photo ? (
                          <img src={recipe.photo.url} alt={recipe.title} className="w-full h-48 object-cover" />
                      ) : (
                          <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400">No Image</div>
                      )}
                      <div className="p-4">
                        <h3 className="font-bold text-lg text-gray-900">{recipe.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">by {recipe.chef ? recipe.chef.name : 'Unknown Chef'}</p>
                        <p className="text-gray-700 text-sm line-clamp-2">{recipe.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;

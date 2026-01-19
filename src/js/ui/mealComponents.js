const recipesGrid = document.getElementById('recipes-grid');
const mealDetailsUi = document.getElementById('meal-details-section-content')
const productsUi = document.getElementById('products-grid')
// =========== Loading Spinner Design ============
const loddingMessage = `<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>`
// =========== Empty State Design ============
const noRecipeMessage = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`
export function showloading(i) {
  if (i === 1) {
    recipesGrid.innerHTML = loddingMessage;
  } else if (i === 2) {
    mealDetailsUi.innerHTML = loddingMessage
  }else if (i === 3) {
    productsUi.innerHTML = loddingMessage
  }
}
export function DisplayAreas(Areas) {
  let box = ``;
  Areas.forEach((Element) => {
    box += `<button "
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="${Element.name}">
            ${Element.name}
          </button>`;
  });
  document.getElementById('area-filter').innerHTML += box;
}
export function DisplayCatogaries(Catogaryies, mealCategoriesConfig) {
  let box = ``;
  Catogaryies.forEach((Element) => {
    mealCategoriesConfig.forEach((config) => {
      if (Element.name === config.name) {
        box += `<div 
            class="category-card ${config.bg} rounded-xl p-3 ${config.border} ${config.hover} cursor-pointer transition-all group"
            data-category="${Element.name}">
            <div class="flex items-center gap-2.5">
              <div
                class="text-white w-9 h-9 ${config.iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                <i class="${config.icon}"></i>
              </div>
              <div>
                <h3 class="text-sm font-bold text-gray-900">${Element.name}</h3>
              </div>
            </div>
          </div>`;
      }
    })
  });
  document.getElementById('categories-grid').innerHTML = box;
}
export function DisplayMeals(Meals, name, isSearch = false) {
  document.getElementById('recipes-count').innerText = `Showing ${Meals.length} ${isSearch ? `recipes for  ${name} ` : ` ${name ? name : ''} recipes`}`
  if (Meals.length === 0) {
    recipesGrid.innerHTML = noRecipeMessage;

  } else {
    let box = ``;
    Meals.forEach((Element) => {
      box += ` <div
            class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            data-meal-id="${Element.id}">
            <div class="relative h-48 overflow-hidden">
              <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src="${Element.thumbnail}" alt="${Element.name}"
                loading="lazy" />
              <div class="absolute bottom-3 left-3 flex gap-2">
                <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                  ${Element.category}
                </span>
                <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                    ${Element.area}
                </span>
              </div>
            </div>
            <div class="p-4">
              <h3
                class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                ${Element.name}
              </h3>
              <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                ${Element.instructions ? Element.instructions.slice(0, 100) : 'Delicious recipe to try!'}
              </p>
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-gray-900">
                  <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${Element.category}
                </span>
                <span class="font-semibold text-gray-500">
                  <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                  ${Element.area}
                </span>
              </div>
            </div>
          </div>`;
    });
    document.getElementById('recipes-grid').innerHTML = box;
  }
}

export function DisplayMealDetails(details, Nutrition) {

  let mealTagsUi = ``;
  if (details.tags.length > 0) {
    if (details.tags.length === 1) {
      mealTagsUi += `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${details.tags[0]}</span>`;
    } else {
      for (let i = 0; i < 2; i++) {
        mealTagsUi += `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${details.tags[i]}</span>`;
      }
    }

  }

  let mealIngredientsUi = ``;
  details.ingredients.forEach((ingredient) => {
    mealIngredientsUi += `<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                  <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${ingredient.measure}</span>
                    ${ingredient.ingredient}
                  </span>
                </div>`;
  });
  let mealInstructionsUi = ``;
  details.instructions.forEach((instruction, index) => {
    mealInstructionsUi += `<div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    ${index + 1}
                  </div>
                  <p class="text-gray-700 leading-relaxed pt-2">
                    ${instruction}
                  </p>
                </div>`;
  })
  let mealVideosUi = ``;
  if (details.youtube) {
    let youtubeUrl = new URL(details.youtube);
    let videoId = youtubeUrl.searchParams.get('v');
    let embedUrl = `https://www.youtube.com/embed/${videoId}`
    mealVideosUi = `<div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-video text-red-500"></i>
                Video Tutorial
              </h2>
              <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                <iframe src="${embedUrl}" class="absolute inset-0 w-full h-full"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen>
                </iframe>
              </div>
            </div>`;
  }


  mealDetailsUi.innerHTML = `<div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div class="relative h-80 md:h-96">
            <img src="${details.thumbnail}"
              alt="${details.name}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute bottom-0 left-0 right-0 p-8">
              <div class="flex items-center gap-3 mb-3">
                <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">Chicken</span>
                <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">Japanese</span>
                ${mealTagsUi}
              </div>
              <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                ${details.name}
              </h1>
              <div class="flex items-center gap-6 text-white/90">
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-clock"></i>
                  <span>30 min</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-utensils"></i>
                  <span id="hero-servings">${Nutrition ? Nutrition.servings : '4'} servings</span>
                </span>
                <span class="flex items-center gap-2">
                  <i class="fa-solid fa-fire"></i>
                  <span id="hero-calories">${Nutrition ? Nutrition.perServing.calories : '400'} cal/serving</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap gap-3 mb-8">
          <button id="log-meal-btn"
            class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            data-meal-id="52772">
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Log This Meal</span>
          </button>
        </div>

        <!-- Main Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column - Ingredients & Instructions -->
          <div class="lg:col-span-2 space-y-8">
            <!-- Ingredients -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-list-check text-emerald-600"></i>
                Ingredients
                <span class="text-sm font-normal text-gray-500 ml-auto">9 items</span>
              </h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${mealIngredientsUi}
              </div>
            </div>

            <!-- Instructions -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                Instructions
              </h2>
              <div class="space-y-4">
                ${mealInstructionsUi}
              </div>
            </div>

            <!-- Video Section -->
            ${mealVideosUi}
          </div>
          
          <!-- Right Column - Nutrition -->
          <div class="space-y-6">
            <!-- Nutrition Facts -->
            <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                Nutrition Facts
              </h2>
              <div id="nutrition-facts-container">
                <p class="text-sm text-gray-500 mb-4">Per serving</p>

                <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                  <p class="text-sm text-gray-600">Calories per serving</p>
                  <p class="text-4xl font-bold text-emerald-600">${Nutrition ? Nutrition.perServing.calories : '400'}</p>
                  <p class="text-xs text-gray-500 mt-1">Total: ${Nutrition ? Nutrition.totals.calories : '1000'} cal</p>
                </div>
                
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                      <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.protein : '0'}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.protein / 50) * 100 : '0'}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.carbs : '0'}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.carbs / 275) * 100 : '0'}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                      <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.fat : '0'}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.fat / 78) * 100 : '0'}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                      <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.fiber : '0'}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.fiber / 28) * 100 : '0'}%"></div>
                  </div>

                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                      <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.sugar : '0'}g</span>
                  </div>
                  <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.sugar / 50) * 100 : '0'}%"></div>
                  </div>
                <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <span class="text-gray-700">Saturated Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${Nutrition ? Nutrition.perServing.saturatedFat : '0'}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div class="bg-red-500 h-2 rounded-full" style="width: ${Nutrition ? (Nutrition.perServing.saturatedFat / 20) * 100 : '0'}%"></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${Nutrition ? Nutrition.perServing.cholesterol : '0'}mg</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${Nutrition ? Nutrition.perServing.sodium : '0'}mg</span>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>`;

}
export function filterByArea(area) {
  console.log(area);
}
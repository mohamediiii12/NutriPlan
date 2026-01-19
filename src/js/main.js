
import { getAreaMeals, getFilteredMeals, getMealsCatogary, getRandomMeals, getSingleMeal, searchMeal, postMealAndGetNutrition } from "./api/mealdb.js";
import { getProductCategory, getProductByCategory, getSearchProduct, getProductByBarCode } from "./api/productdb.js";
import { mealCategoriesConfig, ProductCategoriesConfig } from "./state/appState.js";
import { DisplayAreas, DisplayCatogaries, DisplayMeals, showloading, DisplayMealDetails } from "./ui/mealComponents.js";
import { DisplayProductCategories, DisplayProductModal, DisplayProducts, noProductsMessage } from "./ui/productComponent.js";

const appLoading = document.getElementById('app-loading-overlay');
const searchInput = document.getElementById('search-input');
const allSections = Array.from(document.getElementById('main-content').children);
const mealDetailsSection = document.getElementById('meal-details');
const overlay = document.getElementById('sidebar-overlay');
const sidebar = document.getElementById('sidebar');
const sidebarBtn = document.querySelectorAll('#sidebar ul li a')
let Areas;
let Catogaryies;
let Meals;
async function openningWebSite() {
   Areas = await getAreaMeals();
   DisplayAreas(Areas);

   Catogaryies = await getMealsCatogary();
   DisplayCatogaries(Catogaryies, mealCategoriesConfig);

   Meals = await getRandomMeals(25);
   DisplayMeals(Meals);
   appLoading.classList.add('hidden');
}
await openningWebSite();


document.getElementById('header-menu-btn').addEventListener('click', (e) => {
   e.stopPropagation();
   openAndClose('open');
   document.body.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target)) {
         openAndClose('close');
      }
   })
});

document.getElementById('sidebar-close-btn').addEventListener('click', e => {
   openAndClose('close');
});
function openAndClose(action) {
   if (action == 'open') {
      sidebar.classList.add('open');
      overlay.classList.add('active');
      document.body.classList.add('overflow-hidden');
   } else if (action == 'close') {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
   }

}
const areaFilterBtns = Array.from(document.querySelectorAll('#area-filter button'));
// let allMeals =await getRandomMeals(280);
areaFilterBtns.forEach(btn => {
   btn.addEventListener('click', async (e) => {
      showloading(1);
      areaFilterBtns.forEach(button => {
         button.classList.remove('hover:bg-emerald-700', 'hover:text-white', 'bg-emerald-600', 'text-white');
         button.classList.add('hover:bg-gray-200', 'bg-gray-100', 'text-gray-700');
      });
      btn.classList.add('hover:bg-emerald-700', 'hover:text-white', 'bg-emerald-600', 'text-white');
      btn.classList.remove('hover:bg-gray-200', 'bg-gray-100', 'text-gray-700');

      const area = btn.getAttribute('data-area');
      if (area === 'All-Cuisines') {
         DisplayMeals(Meals);
         openRecipeDetails();
      } else {
         const newMeals = Array.from(await getFilteredMeals(area, 'area'));
         DisplayMeals(newMeals, area);
         openRecipeDetails();
      }
   });
});

const categoryBtns = Array.from(document.querySelectorAll('#categories-grid .category-card'));
categoryBtns.forEach((btn, index) => {
   btn.addEventListener('click', async (e) => {
      showloading(1);
      const category = btn.getAttribute('data-category');
      const newMeals = Array.from(await getFilteredMeals(category, 'category'));
      DisplayMeals(newMeals, category);
      openRecipeDetails();
   });
});

searchInput.addEventListener('keyup', async (e) => {
   showloading(1);
   if (e.target.value.length === 0) {
      DisplayMeals(Meals);
   } else {
      const searchTerm = e.target.value;
      const newMeals = Array.from(await searchMeal(searchTerm));
      DisplayMeals(newMeals, searchTerm, true);
      openRecipeDetails();
   }

});


function changeHeader(h1, p) {
   document.querySelector('#header h1').innerHTML = h1;
   document.querySelector('#header p').innerHTML = p;
}
function openRecipeDetails() {
   const recipesCards = Array.from(document.querySelectorAll('#recipes-grid .recipe-card'));
   recipesCards.forEach(card => {
      card.addEventListener('click', async (e) => {
         showloading(2);
         changeHeader("Recipe Details", "View full recipe information and nutrition facts")
         allSections.forEach(section => {
            if (section.id !== 'header') {
               section.classList.add('hidden');
            }
         });
         mealDetailsSection.classList.remove('hidden');
         const mealId = card.getAttribute('data-meal-id');
         console.log(mealId);

         let mealDetails = await getSingleMeal(mealId);
         console.log(mealDetails);

         let Nutrition = await postMealAndGetNutrition(mealDetails);
         console.log(Nutrition);

         DisplayMealDetails(mealDetails, Nutrition || null);
      });
   })
}
openRecipeDetails();

const backBtn = document.getElementById('back-to-meals-btn');
backBtn.addEventListener('click', (e) => {
   changeHeader("Meals & Recipes", "Discover delicious and nutritious recipes tailored for you")
   allSections.forEach(section => {
      allSections[4].classList.add('hidden');
      if (section.id !== 'products-section' & section.id !== 'foodlog-section' & section.id !== 'meal-details') {
         section.classList.remove('hidden');
      }
   })
})

sidebarBtn.forEach(btn => {
   btn.addEventListener('click', (e) => {
      let sectionName = btn.getAttribute('data-page');
      document.getElementById('products-grid').innerHTML = noProductsMessage;
      allSections.forEach(section => {
         if (section.id !== "header") {
            section.classList.add('hidden');
         }
      })
      sidebarBtn.forEach(button => {
         button.classList.remove('bg-emerald-50', 'text-emerald-700');
         button.classList.add('text-gray-600', 'hover:bg-gray-50');
      })
      btn.classList.remove('text-gray-600', 'hover:bg-gray-50');
      btn.classList.add('bg-emerald-50', 'text-emerald-700');
      if (sectionName === 'home-section') {
         changeHeader("Meals & Recipes", "Discover delicious and nutritious recipes tailored for you")
         document.getElementById('search-filters-section').classList.remove('hidden');
         document.getElementById('meal-categories-section').classList.remove('hidden');
         document.getElementById('all-recipes-section').classList.remove('hidden');
      } else if (sectionName === 'products-section' ) {
         changeHeader("Product Scanner", "Search packaged foods by name or barcode")
         document.getElementById(sectionName).classList.remove('hidden');
         // displayBtns();
      }else if(sectionName === 'foodlog-section'){
         changeHeader("Food Log", "Track your daily nutrition and food intake")
         document.getElementById(sectionName).classList.remove('hidden');
      }
   });
});

let productCategories = await getProductCategory();
console.log(productCategories);
DisplayProductCategories(productCategories, ProductCategoriesConfig);

let productCategoriesBtns = Array.from(document.getElementById('product-categories').children);
let categoryName;
let products;

productCategoriesBtns.forEach(btn => {
   btn.addEventListener('click', async (e) => {
      showloading(3);
      categoryName = btn.getAttribute('data-category');
      products = await getProductByCategory(categoryName);
      DisplayProducts(products, categoryName.split('-').slice(0, 1).join(' '), false);
      displayModalFromCards()
   });
})
const productSearchInput = document.getElementById('product-search-input');
const productSearchBtn = document.getElementById('search-product-btn');
productSearchBtn.addEventListener('click', async (e) => {
   showloading(3);
   if (productSearchInput.value.length === 0) {
      DisplayProducts(products, categoryName.split('-').slice(0, 1).join(' '), true);
      displayModalFromCards()
   } else {
      let searchTerm = productSearchInput.value;
      products = await getSearchProduct(searchTerm);
      DisplayProducts(products, searchTerm, true);
      displayModalFromCards()
   };
});

const nutriScoreBtns = Array.from(document.getElementById('filter-NutriScore').children);
nutriScoreBtns.forEach(btn => {
   btn.addEventListener('click', (e) => {
      showloading(3);
      let NutriScore = btn.getAttribute('data-grade');
      if (NutriScore === 'all') {
         DisplayProducts(products, categoryName.split('-').slice(0, 1).join(' '), false);
         displayModalFromCards()
      } else {
         let productss = products.filter(product => {
            return product.nutritionGrade === NutriScore;
         });
         DisplayProducts(productss, categoryName.split('-').slice(0, 1).join(' '), false);
         displayModalFromCards()
      }
   });
});

const barcodeInput = document.getElementById('barcode-input');
const barcodeBtn = document.getElementById('lookup-barcode-btn');
barcodeBtn.addEventListener('click', async (e) => {
   let barCode = barcodeInput.value;
   let wantedProduct = await getProductByBarCode(barCode);
   console.log(wantedProduct);
   DisplayProductModal(wantedProduct);
});

function displayModalFromCards() {
   let productCards = Array.from(document.getElementById('products-grid').children);
productCards.forEach(card => {
   card.addEventListener('click', async (e) => {
      let barCode = card.id;
      console.log(barCode);

      let wantedProduct = await getProductByBarCode(barCode);
      console.log(wantedProduct);
      DisplayProductModal(wantedProduct);
      document.getElementById('close-product-modal').addEventListener('click', (e) => {
   document.getElementById('product-detail-modal').classList.add('hidden');
})
   })
})
}








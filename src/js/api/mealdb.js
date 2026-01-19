

export async function getAreaMeals() {
   const response = await fetch('https://nutriplan-api.vercel.app/api/meals/areas');
   if (response.ok) {
      const data = await response.json();
      let results = [];
      data.results.forEach(element => {
         if (results.length < 10) {
            results.push(element);
         }
      })
      
      return results;
   }
}

export async function getMealsCatogary() {
   const response = await fetch('https://nutriplan-api.vercel.app/api/meals/categories');
   if (response.ok) {
      const data = await response.json();
      let results = [];
      data.results.forEach(element => {
         if (results.length < 12) {
            results.push(element);
         }
      })
      
      return results;

   }
}

export async function getRandomMeals(count) {
   const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/random?count=${count}`);
   if (response.ok) {
      console.log(response);
      const data = await response.json();
      console.log(data);
      if(data.message==='success'){
         return data.results;
      }   
   }else if(response.status===500) {
      return getRandomMeals(count);
   }
}
export async function getFilteredMeals(name, filter) {
   if (filter === 'area') {
      const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${name}&page=1&limit=20`);
      if (response.ok) {
         const data = await response.json();
         return data.results;
      }
   } else if (filter === 'category') {
      const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${name}&page=1&limit=20`);
      if (response.ok) {
         const data = await response.json();
         return data.results;
      }
   }
}
export async function searchMeal(searchTerm) {
   let url = `https://nutriplan-api.vercel.app/api/meals/search?`
   if (searchTerm.trim().length === 1) {
      url += `f=${searchTerm}&page=1&limit=25`
   } else if (searchTerm.trim().length > 1) {
      url += `q=${searchTerm}&page=1&limit=25`
   }
   console.log(url);
   console.log(searchTerm);
   const response = await fetch(url);
   if (response.ok) {
      const data = await response.json();
      return data.results;
   }else if(response.status===500){
      return searchMeal(searchTerm);
   }
}

export async function getSingleMeal(id) {
   const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
   if (response.ok) {
      const data = await response.json();
      return data.result;
   }else if (response.status===500) {
      return getSingleMeal(id);
   }
}
console.log(await getSingleMeal(52817));

export async function postMealAndGetNutrition(meal) {
   
   let recipeName = meal.name;
   let mealIngredients = meal.ingredients;
   mealIngredients = mealIngredients.map((ingredient) => {
      ;
      const invalidMeasures = ["To serve", "Zest of 1", "some", "as needed"];
      for (let invalid of invalidMeasures) {
    if (ingredient.measure.includes(invalid)) return null;
  }
  return`${ingredient.measure} ${ingredient.ingredient}`
   }).filter((ingredient) => {
      return ingredient !== null;
   });
      console.log("Nutrition POST payload:", {
       recipeName,
       mealIngredients
     });
   let postOpj = {
      "recipeName": recipeName,
      "ingredients": mealIngredients
   }
   const apiKey = 'oGqyyigI4jXoF0rblCZTfTkptTMkmZcY5Wug5KOX';
      const response = await fetch(`https://nutriplan-api.vercel.app/api/nutrition/analyze`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
         'x-api-key': apiKey
      },
      body: JSON.stringify(postOpj)
   });
   if (response.ok) {
      let data = await response.json();
      console.log(data);
      if (data.success) {
         return data.data;
      }
   }else if(response.status===500){
      return postMealAndGetNutrition(meal);
   }else{
      return null;
   }
   
};


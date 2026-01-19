export const noProductsMessage = `<div id="products-empty" class="py-12">
                    <div class="text-center">
                        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="text-3xl text-gray-400" data-fa-i2svg=""><svg class="svg-inline--fa fa-box-open" data-prefix="fas" data-icon="box-open" role="img" viewBox="0 0 640 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M560.3 237.2c10.4 11.8 28.3 14.4 41.8 5.5 14.7-9.8 18.7-29.7 8.9-44.4l-48-72c-2.8-4.2-6.6-7.7-11.1-10.2L351.4 4.7c-19.3-10.7-42.8-10.7-62.2 0L88.8 116c-5.4 3-9.7 7.4-12.6 12.8L27.7 218.7c-12.6 23.4-3.8 52.5 19.6 65.1l33 17.7 0 53.3c0 23 12.4 44.3 32.4 55.7l176 99.7c19.6 11.1 43.5 11.1 63.1 0l176-99.7c20.1-11.4 32.4-32.6 32.4-55.7l0-117.5zm-240-9.8L170.2 144 320.3 60.6 470.4 144 320.3 227.4zm-41.5 50.2l-21.3 46.2-165.8-88.8 25.4-47.2 161.7 89.8z"></path></svg></i>
                        </div>
                        <p class="text-gray-500 text-lg mb-2">No products to display</p>
                        <p class="text-gray-400 text-sm">Search for a product or browse by category</p>
                    </div>
                </div>`
export function DisplayProductCategories(categories, ProductCategoriesConfig) {
   let box = ``;
   categories.forEach((Element) => {
      ProductCategoriesConfig.forEach((config) => {
         console.log(Element.name, config.name);
         if (Element.name === config.name) {


            box += `<button data-category="${Element.name}"
              class="product-category-btn flex-shrink-0 px-5 py-3 ${config.btnGradient} text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              <i class="${config.icon} mr-1.5"></i>${Element.name.split(' ').slice(0, 1).join(' ')}
            </button>`;
         }
      })
   });

   document.getElementById('product-categories').innerHTML = box;
}

export function DisplayProducts(products,name,isSearch)
 {
   document.getElementById('products-count').innerHTML=`Found  ${isSearch ? `Products for  ${name} ` : ` ${name ? name : ''} products`}`;
   if (products.length === 0) {
      document.getElementById('products-grid').innerHTML = noProductsMessage;
   } else {
      let box = ``;
      products.forEach((Element) => {
         let novaGroup = ``;
         if(Element.novaGroup== 1){
            novaGroup =`<div
                  class="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 1">
                  1
                </div>`
         }else if(Element.novaGroup== 2){
            novaGroup =`<div
                  class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 2">
                  2
                </div>`
         }else if(Element.novaGroup== 3){
            novaGroup =`<div
                  class="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 3">
                  3
                </div>`
         }else if(Element.novaGroup== 4){
            novaGroup =`<div
                  class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                  title="NOVA 4">
                  4
                </div>`
         }

         let nutritionGrade = ``;
         if (Element.nutritionGrade==="a") {
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score A
                </div>`
         }else if (Element.nutritionGrade==="b") {
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-lime-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score B
                </div>`
         }else if (Element.nutritionGrade==="c") {
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score C
                </div>`
         }else if (Element.nutritionGrade==="d") {
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score D
                </div>`
         }else if (Element.nutritionGrade==="e") {
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score E
                </div>`
         }else if(Element.nutritionGrade==="unknown"){
            nutritionGrade = `<div
                  class="absolute top-2 left-2 bg-gray-400 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score Unknown
                </div>`
         }

         box +=`<div id="${Element.barcode}"
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode="${Element.barcode}">
              <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src="${Element.image}"
                  alt="${Element.name}" loading="lazy" />

                <!-- Nutri-Score Badge -->
                ${nutritionGrade}

                <!-- NOVA Badge -->
                ${novaGroup}
              </div>

              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                  ${Element.brand}
                </p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                  ${Element.name}
                </h3>

                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-weight-scale mr-1"></i>${((Element.nutrients.protein+Element.nutrients.carbs+Element.nutrients.fat+Element.nutrients.sugar+Element.nutrients.sodium+Element.nutrients.fiber)*3).toFixed(2)}g</span>
                  <span><i class="fa-solid fa-fire mr-1"></i>${Element.nutrients.calories} kcal/100g</span>
                </div>

                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${Element.nutrients.protein.toFixed(2)}g</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${Element.nutrients.carbs.toFixed(2)}g</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${Element.nutrients.fat.toFixed(2)}g</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${Element.nutrients.sugar.toFixed(2)}g</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>
            </div>`
      });
      document.getElementById('products-grid').innerHTML = box;
   }
}

export function DisplayProductModal(product){
   document.getElementById('product-detail-modal').classList.remove('hidden');
   let novaGroup = ``;
         if(product.novaGroup== 1){
            novaGroup =`<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #03814120">
                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style="background-color: #038141">
                  1
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #038141">NOVA</p>
                  <p class="text-[10px] text-gray-600">Processed</p>
                </div>
              </div>`
         }else if(product.novaGroup== 2){
            novaGroup =`<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #fecb0220">
                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style="background-color: #fecb02">
                  2
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #fecb02">NOVA</p>
                  <p class="text-[10px] text-gray-600">Unprocessed</p>
                </div>
              </div>`
         }else if(product.novaGroup== 3){
            novaGroup =`<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #ee810020">
                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style="background-color: #ee8100">
                  3
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #ee8100">NOVA</p>
                  <p class="text-[10px] text-gray-600">Unprocessed</p>
                </div>
              </div>`
         }else if(product.novaGroup== 4){
            novaGroup =`<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #e63e1120">
                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                  style="background-color: #e63e11">
                  4
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #e63e11">NOVA</p>
                  <p class="text-[10px] text-gray-600">Ultra-processed</p>
                </div>
              </div>`
         }

         let nutritionGrade = ``;
         if (product.nutritionGrade==="a") {
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #03814120">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color: #038141">
                  A
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #038141">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Excellent</p>
                </div>
              </div>`
         }else if (product.nutritionGrade==="b") {
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #85bb2f20">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color:#85bb2f">
                  B
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #85bb2f">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Good</p>
                </div>
              </div>`
         }else if (product.nutritionGrade==="c") {
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #fecb0220">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color:#fecb02">
                  C
                </span>
                <div>
                  <p class="text-xs font-bold" style="color:#fecb02">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Average</p>
                </div>
              </div>`
         }else if (product.nutritionGrade==="d") {
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #ee810020">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color:#ee8100">
                  D
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #ee8100">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Poor</p>
                </div>
              </div>`
         }else if (product.nutritionGrade==="e") {
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: #e63e1120">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color:#e63e11">
                  E
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #e63e11">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Bad</p>
                </div>
              </div>`
         }else if(product.nutritionGrade==="unknown"){
            nutritionGrade = `<div class="flex items-center gap-2 px-3 py-1.5 rounded-lg"">
                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold"
                  style="background-color:#999">
                  UNKNOWN
                </span>
                <div>
                  <p class="text-xs font-bold" style="color: #999">Nutri-Score</p>
                  <p class="text-[10px] text-gray-600">Good</p>
                </div>
              </div>`
         }
   document.getElementById('product-detail-modal').innerHTML = ` <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">

      <div class="p-6">
        <!-- Header -->
        <div class="flex items-start gap-6 mb-6">
          <div class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">

            <img src="${product.image}"
              alt="${product.name}" class="w-full h-full object-contain">

          </div>
          <div class="flex-1">
            <p class="text-sm text-emerald-600 font-semibold mb-1">${product.name}</p>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">${product.brand}</h2>
            <p class="text-sm text-gray-500 mb-3">${((product.nutrients.protein+product.nutrients.carbs+product.nutrients.fat+product.nutrients.sugar+product.nutrients.sodium+product.nutrients.fiber)*3).toFixed(2)} g</p>

            <div class="flex items-center gap-3">

              ${nutritionGrade}
              ${novaGroup}

            </div>
          </div>
          <button class="close-product-modal text-gray-400 hover:text-gray-600">
            <i class="text-2xlfas fa-xmark"></i>
          </button>
        </div>

        <!-- Nutrition Facts -->
        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
          <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="text-emerald-600 fas fa-chart-pie"></i>
            Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
          </h3>

          <div class="text-center mb-4 pb-4 border-b border-emerald-200">
            <p class="text-4xl font-bold text-gray-900">${product.nutrients.calories.toFixed(0)}</p>
            <p class="text-sm text-gray-500">Calories</p>
          </div>

          <div class="grid grid-cols-4 gap-4">
            <div class="text-center">
              <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div class="bg-emerald-500 h-2 rounded-full" style="width: ${(product.nutrients.protein/50)*100}%"></div>
              </div>
              <p class="text-lg font-bold text-emerald-600">${product.nutrients.protein.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Protein</p>
            </div>
            <div class="text-center">
              <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div class="bg-blue-500 h-2 rounded-full" style="width: ${(product.nutrients.carbs/275)*100}%"></div>
              </div>
              <p class="text-lg font-bold text-blue-600">${product.nutrients.carbs.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Carbs</p>
            </div>
            <div class="text-center">
              <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div class="bg-purple-500 h-2 rounded-full" style="width: ${(product.nutrients.fat/78)*100}%"></div>
              </div>
              <p class="text-lg font-bold text-purple-600">${product.nutrients.fat.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Fat</p>
            </div>
            <div class="text-center">
              <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div class="bg-orange-500 h-2 rounded-full" style="width: ${(product.nutrients.sugar/50)*100}%"></div>
              </div>
              <p class="text-lg font-bold text-orange-600">${product.nutrients.sugar.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Sugar</p>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
            <div class="text-center">
              <p class="text-sm font-semibold text-gray-900">${product.nutrients.sodium.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Saturated Fat</p>
            </div>
            <div class="text-center">
              <p class="text-sm font-semibold text-gray-900">${product.nutrients.fiber.toFixed(1)}g</p>
              <p class="text-xs text-gray-500">Fiber</p>
            </div>
            <div class="text-center">
              <p class="text-sm font-semibold text-gray-900">0.00g</p>
              <p class="text-xs text-gray-500">Salt</p>
            </div>
          </div>
        </div>

        <!-- Additional Info -->

        <div class="bg-gray-50 rounded-xl p-5 mb-6">
          <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <i class="text-gray-600 fa-list fas"></i>
            Ingredients
          </h3>
          <p class="text-sm text-gray-600 leading-relaxed">milk cream, cream, sugar, banana, bacteria</p>
        </div>



        <div class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
          <h3 class="font-bold text-red-700 mb-2 flex items-center gap-2">
            <i class="fas fa-triangle-exclamation"></i>
            Allergens
          </h3>
          <p class="text-sm text-red-600">en:banana,en:milk</p>
        </div>


        <!-- Actions -->
        <div class="flex gap-3">
          <button
            class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
            data-barcode="6111242100992">
            <i class="mr-2 fas  fa-plus"></i>Log This Food
          </button>
          <button id="close-product-modal"
            class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
            Close
          </button>
        </div>
      </div>

    </div>`;
}

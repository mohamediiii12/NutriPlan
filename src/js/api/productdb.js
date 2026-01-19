export async function getProductCategory() {
   const response = await fetch(
      "https://nutriplan-api.vercel.app/api/products/categories"
   );

   if (response.ok) {
      const data = await response.json();
      let results = [];

      data.results.forEach((element) => {
         let catoName = element.name.toLowerCase().replaceAll(" ", "");

         if (
               catoName === "breakfasts" ||
               catoName === "beverages" ||
               catoName === "snacks" ||
               catoName === "dairies" ||
               catoName === "fruitsandvegetablesbasedfoods" ||
               catoName === "vegetablesbasedfoods" ||
               catoName === "breads" ||
               catoName === "meats" ||
               catoName === "frozenfoods" ||
               catoName === "sauces"
         ) {
            results.push(element);
         }
      });

      return results;
   } else if (response.status === 500) {
      return getProductCategory();
   }
}
export async function getProductByCategory(category) {
   const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${category}`
   );
   if (response.ok) {
      const data = await response.json();
      return data.results;
   }else if (response.status === 500) {
      return getProductByCategory(category);
   }
}
export async function getSearchProduct(searchTerm) {
   const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${searchTerm}&page=1&limit=24`
   );
   if (response.ok) {
      const data = await response.json();
      return data.results;
   }else if (response.status === 500) {
      return getSearchProduct(searchTerm);
   }
}
export async function getProductByBarCode(barCode) {
   const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barCode}`
   );
   if (response.ok) {
      const data = await response.json();
      return data.result;
   }else if (response.status === 500) {
      return getProductByBarCode(barCode);
   }
}
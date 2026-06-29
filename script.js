const productsDiv = document.getElementById("products");

URL="https://dummyjson.com/products?limit=500"
fetch(URL)
  .then((response) => response.json())
  .then((data) => {
    data.products.forEach((product) => {
      
      const card = document.createElement("div");
      card.className = "card";

     
      const img = document.createElement("img");
      img.src = product.thumbnail;
      img.alt = product.title;

   
      const title = document.createElement("h3");
      title.textContent = product.title;

      const description = document.createElement("desc");
     description.textContent = product.description;

     
      const bottom = document.createElement("div");
      bottom.className = "bottom";

      const price = document.createElement("p");
      price.className = "price";
      price.textContent =  (product.price)*96+"Rs";

      const btn = document.createElement("button");
      btn.textContent = "Add to Cart";

      bottom.append(price,btn);

      const btm = document.createElement("button");
       btm.textContent = "View Details";
       btm.className = "details-btn";

      btm.addEventListener("click", () => {
      window.location.href = `details.html?id=${product.id}`;
      });

      card.append(img,title,description,bottom,btm);

      

      productsDiv.appendChild(card);
    });
  })
  .catch((error) => {
    console.log("Error:", error);
  });
const container = document.getElementById("productDetails");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");


fetch(`https://dummyjson.com/products/${id}`)
    .then(response => response.json())
    .then(product => {

        const card = document.createElement("div");
        card.className = "details-card";

        const img = document.createElement("img");
        img.src = product.thumbnail;

        const title = document.createElement("h2");
        title.textContent = product.title;

        const desc = document.createElement("p");
        desc.textContent = product.description;

        const brand = document.createElement("p");
        brand.innerHTML = `<strong>Brand:</strong> ${product.brand}`;

        const category = document.createElement("p");
        category.innerHTML = `<strong>Category:</strong> ${product.category}`;

        const price = document.createElement("p");
        price.innerHTML = `<strong>Price:</strong> $${product.price}`;

        const discount = document.createElement("p");
        discount.innerHTML = `<strong>Discount:</strong> ${product.discountPercentage}%`;

        const rating = document.createElement("p");
        rating.innerHTML = `<strong>Rating:</strong> ⭐ ${product.rating}`;

        const stock = document.createElement("p");
        stock.innerHTML = `<strong>Stock:</strong> ${product.stock}`;

        card.append(
            img,
            title,
            desc,
            brand,
            category,
            price,
            discount,
            rating,
            stock
        );

        container.appendChild(card);
    })
    .catch(error => console.log(error));
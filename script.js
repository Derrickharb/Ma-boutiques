let cart = [];
let total = 0;
function addToCart(name, price) {
    cart.push({name,price});
    total += price;
    
    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("total").innerText = total;

    let li = document.createElement("li");
    li.textContent= `${name} - ${price} Fcfa`;
    document.getElementById("cart-items").appendChild(li);
    alert("JavaScript connecté avec succès !");
}
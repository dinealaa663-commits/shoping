let cart = 0;

// CAPTCHA
let a = Math.floor(Math.random() * 10);
let b = Math.floor(Math.random() * 10);

document.getElementById("num1").innerText = a;
document.getElementById("num2").innerText = b;

function verifyCaptcha() {

  let answer = document.getElementById("captcha-answer").value;

  if (parseInt(answer) === a + b) {

    document.getElementById("captcha-page").style.display = "none";
    document.getElementById("shop-page").style.display = "block";

  } else {

    document.getElementById("captcha-message").innerText = "Réponse incorrecte ❌";

  }
}

// CART
function addToCart(product) {

  cart++;

  document.getElementById("cart-count").innerText = cart;

  alert(product + " ajouté au panier 🛒");
}
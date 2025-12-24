

let getId = new URLSearchParams(window.location.search);

console.log(getId.get("id"));

let allProducts = JSON.parse(localStorage.getItem("productdetails"));
console.log(allProducts);

let findId = getId.get("id");
let convertToNumber = Number(findId);

let selectedProduct = allProducts.find((item) => item.id === convertToNumber);
let mapdata = allProducts.filter((item) => item.id === convertToNumber);


console.log("Selected Product:", selectedProduct);



let item = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cartData").innerHTML = mapdata.map((item , index) => {

  let { imgs, image, price, id } = item; //Destructuring

          return `
                <div class="box1">
                    ${imgs.map((img , i) => {
                        return `<div class="box3"><img src="${img}" class="img" id="sideImg-${id}-${i}" onmouseover="mainImg(${id},${index},${i})()"></div>`;
                      })
                      .join(" ")}                      
                </div>

                <div class="box2">
                    <img src="${image}" class="img" id="mainImg-${id}-${index}">      
                </div>      
            `;
});


function addToCart() {

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      let existing = cart.find(p=>p.id === selectedProduct.id);
      

      if (existing) {


        existing.quantity = (existing.quantity || 1) + 1;

        console.log(existing);

      } else {

        cart.push({...selectedProduct,quantity:1}); //spread operator

      }

      localStorage.setItem("cart",JSON.stringify(cart));

      window.location.href=`./addtocart.html`;
};


//changing the image in add to cart page

function mainImg(id,mainIndex,subIndex){

    console.log(id,mainIndex,subIndex);
    
    document.getElementById(`mainImg-${id}-${mainIndex}`).src = document.getElementById(`sideImg-${id}-${subIndex}`).src;
};





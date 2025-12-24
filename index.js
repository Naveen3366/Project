const menuBtn = document.querySelector(".menu-icon span");
const searchBtn = document.querySelector(".search-icon");
const cancelBtn = document.querySelector(".cancel-icon");
const items = document.querySelector(".nav-items");
const form = document.querySelector("form");
menuBtn.onclick = () => {
  items.classList.add("active");
  menuBtn.classList.add("hide");
  searchBtn.classList.add("hide");
  cancelBtn.classList.add("show");
};
cancelBtn.onclick = () => {
  items.classList.remove("active");
  menuBtn.classList.remove("hide");
  searchBtn.classList.remove("hide");
  cancelBtn.classList.remove("show");
  form.classList.remove("active");
  cancelBtn.style.color = "#ff3d00";
};
searchBtn.onclick = () => {
  form.classList.add("active");
  searchBtn.classList.add("hide");
  cancelBtn.classList.add("show");
};

let products = [
  {
    name: "Laptop",
    price: 64000,
    brand: "Lenovo",
    color: "Silver",
    id: 1,
    image: "./images/laptop.jpg",
    imgs: [
      "./images/lenovo2.jpg",
      "./images/lenovo3.jpg",
      "./images/lenovo4.jpg",
      "./images/lenovo5.jpg",      
    ],
  },
  {
    name: "Mobile",
    price: 15480,
    brand: "Redmi",
    color: "Silver",
    id: 2,
    image: "./images/mobile.jpg",
    imgs: [
      "./images/redmi2.jpg",
      "./images/redmi3.jpg",
      "./images/redmi4.jpg",
      "./images/redmi5.jpg",
    ],
  },
  {
    name: "Trimmer",
    price: 1449,
    brand: "Philips",
    color: "green",
    id: 3,
    image: "./images/trimmer.jpg",
    imgs: [
      "./images/trimmer2.jpg",
      "./images/trimmer3.jpg",
      "./images/trimmer4.jpg",
      "./images/trimmer5.jpg",      
    ],
  },
  {
    name: "Jacket",
    price: 2700,
    brand: "Lymio",
    color: "Olive",
    id: 4,
    image: "./images/Jacket.jpg",
    imgs: [
      "./images/lymio2.jpg",
      "./images/lymio3.jpg",
      "./images/lymio4.jpg",
      "./images/lymio5.jpg",      
    ],
  },
  {
    name: "Light",
    price: 1999,
    brand: "Murphy Stellar",
    color: "Silver",
    id: 5,
    image: "./images/light.jpg",
    imgs: [
      "./images/light.jpg",
      "./images/light.jpg",
      "./images/light.jpg",
      "./images/light.jpg",
    ],
  },
  {
    name: "Torch",
    price: 1397,
    brand: "Ibell Luminex",
    color: "Grey",
    id: 6,
    image: "./images/torch.jpg",
    imgs: [
      "./images/torch.jpg",
      "./images/torch.jpg",
      "./images/torch.jpg",
      "./images/torch.jpg",
    ],
  },
  {
    name: "Charger",
    price: 999,
    brand: "Portronics",
    color: "White",
    id: 7,
    image: "./images/charger.jpg",
    imgs: [
      "./images/charger.jpg",
      "./images/charger.jpg",
      "./images/charger.jpg",
      "./images/charger.jpg",
    ],
  },
  {
    name: "Headphone",
    price: 2499,
    brand: "Anc",
    color: "Black",
    id: 8,
    image: "./images/Headphone.jpg",
    imgs: [
      "./images/Headphone.jpg",
      "./images/Headphone.jpg",
      "./images/Headphone.jpg",
      "./images/Headphone.jpg",
    ],
  },
  {
    name: "Speaker",
    price: 54999,
    brand: "Marshall",
    color: "gold",
    id: 9,
    image: "./images/speaker.webp",
    imgs: [
      "./images/marshall2.jpg",
      "./images/marshall3.jpg",
      "./images/marshall4.jpg",
      "./images/marshall5.jpg",
    ],
  },
  {
    name: "Home Theater",
    price: 23999,
    brand: "Zebronics",
    color: "Cream",
    id: 10,
    image: "./images/Home Theater.jpg",
    imgs: [
      "./images/Home Theater.jpg",
      "./images/Home Theater.jpg",
      "./images/Home Theater.jpg",
      "./images/Home Theater.jpg",
    ],
  },
  {
    name: "Watch",
    price: 3500,
    brand: "Nervfit",
    color: "Green",
    id: 11,
    image: "./images/Watch.jpg",
    imgs: [
      "./images/Watch.jpg",
      "./images/Watch.jpg",
      "./images/Watch.jpg",
      "./images/Watch.jpg",
    ],
  },
  {
    name: "Washing Machine",
    price: 16480,
    brand: "Haier",
    color: "Blue",
    id: 12,
    image: "./images/washing machine.jpg",
    imgs: [
      "./images/washing machine.jpg",
      "./images/washing machine.jpg",
      "./images/washing machine.jpg",
      "./images/washing machine.jpg",
    ],
  }
];


// Displaying the products in the home page

function productshow(data = products) {
  const container = document.getElementById("productItems");
  console.log("search",data);

  if (data.length === 0) {
    container.innerHTML = `<h4 class="text-center mt-4">No products found</h4>`;
    return;
  }

  container.innerHTML = data
    .map((value) => {
      return `      
        <div class="col-md-3 mb-4">
          <div class="card" style="width: 18rem">
            <img src="${value.image}" class="card-img-top" height="250" />
            <div class="card-body">
              <h5 class="card-title">${value.brand}</h5>
            </div>
            <ul class="list-group list-group-flush">
              <li class="list-group-item text-center">${value.name}</li>
              <li class="list-group-item text-center">₹${value.price}</li>
            </ul>
            <div class="card-body text-center">          
              <button class="btn btn-outline-success" onclick="productPage(${value.id})">
                Add to cart
              </button>
            </div>
          </div>
        </div>`;
    })
    .join("");
}


const searchForm = document.getElementById("searchForm");
const searchInput = document.querySelector(".search-data");

searchForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchText) ||
    product.brand.toLowerCase().includes(searchText)
  );

  productshow(filteredProducts);
});

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = products.filter(p =>

    p.name.toLowerCase().includes(value) ||
    p.brand.toLowerCase().includes(value)
  );
console.log(filtered);

  productshow(filtered);  // parameter value passing
});


let item = JSON.parse(localStorage.getItem("cart")) || [];
console.log(item);

let totalItems = item.reduce((sum, item) => sum + item.quantity, 0); // [ {1},{2},{3} ]
console.log(totalItems);

document.getElementById("show").innerHTML = totalItems;

window.addEventListener("DOMContentLoaded", function () {
  productshow();
});

function productPage(itemid) {
  window.location.href = `./cartItem.html?id=${itemid}`;
}

function moveToCart() {
  window.location.href = `./addtocart.html`;
}

window.addEventListener("DOMContentLoaded", () => {
  localStorage.setItem("productdetails", JSON.stringify(products));
});

function loginPage(){
  window.location.href=`./Loginform.html`;
}



// Timeout for inactivity

let inactivityTimer;

function resetInactivityTImer(){

  clearTimeout(inactivityTimer);

  inactivityTimer = setTimeout(()=>{

    window.location.href=`./Loginform.html`;

  },30000);

}

 ['mousemove','keydown','click','scroll','touchstart'].forEach(navi=>{
    document.addEventListener(navi,resetInactivityTImer);
  });

resetInactivityTImer();





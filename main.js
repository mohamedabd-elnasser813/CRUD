var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescInput = document.getElementById("productDesc");
var productImageInput = document.getElementById("productImage");
var SerchInput = document.getElementById("search");
var addbtn = document.getElementById("add");
var updatebtn = document.getElementById("update");
// var myElment  ;

var productList;
var myIndex;
if (localStorage.getItem("products") == null) {
  productList = [];
} else {
  productList = JSON.parse(localStorage.getItem("products"));
  display();
}

function addProduct() {
  if (
    productNameInput.classList.contains("is-valid") &&
    productPriceInput.classList.contains("is-valid") &&
    productCategoryInput.classList.contains("is-valid") &&
    productDescInput.classList.contains("is-valid")
  ) {
    var product = {
      code: productNameInput.value,
      price: productPriceInput.value,
      category: productCategoryInput.value,
      desc: productDescInput.value,
      image: `img/${productImageInput.files[0]?.name}`,
    };
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    display();
    clear();
    // removeValidation();
  } else {
    window.alert("data is not valid");
  }

}

function display() {
  var cartona = "";
  for (var i = 0; i < productList.length; i++) {
    cartona += `<div class="col-md-2">
        <div class="item">
            <img src="${productList[i].image}" class="w-100" alt="">
            <h2 class="h4">Name : ${productList[i].code}</h2>
            <p>Price : ${productList[i].price}</p>
            <p>Category : ${productList[i].category}</p>
            <p>Desc : ${productList[i].desc}</p>
            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger w-100">Delete <i class="fas fa-trash"></i> </button>
            <button onclick="edit (${i})" class="btn btn-outline-warning w-100 my-2">Update <i class="fas fa-pen"></i> </button>
        </div>
        </div>`;
  }
  document.getElementById("myRow").innerHTML = cartona;
}

function deleteProduct(deleteIndex) {
  productList.splice(deleteIndex, 1);
  display();
  localStorage.setItem("products", JSON.stringify(productList));
}

function search() {
  var word = SerchInput.value;
  var cartona = "";
  for (var i = 0; i < productList.length; i++) {
    if (productList[i].code.toLowerCase().includes(word.toLowerCase())) {
      cartona += `<div class="col-md-2">
        <div class="item">
            <img src="img/OPPO Reno10.jpg" class="w-100" alt="">
            <h2 class="h4">Name : ${productList[i].code}</h2>
            <p>Price : ${productList[i].price}</p>
            <p>Category : ${productList[i].category}</p>
            <p>Desc : ${productList[i].desc}</p>
            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger w-100">Delete <i class="fas fa-trash"></i> </button>
            <button class="btn btn-outline-warning w-100 my-2">Update <i class="fas fa-pen"></i> </button>
        </div>
        </div>`;
    }
  }
  document.getElementById("myRow").innerHTML = cartona;
}

function clear() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescInput.value = null;
  productImageInput.value = null;
}

function validateInpts(element) {
  myElment = element;
  var regex = {
    productName: /^[A-Z][a-z]{2,10}$/,
    productPrice: /^[1-9][0-9]{1,5}$/,
    productCategory: /^(tv|mobile|screen|labtop)$/i,
    productDesc: /^\w{3,300}$/,
  };
  if (regex[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }
}

// function removeValidation(myElment) {
//     myElment.classList.remove("is-valid");
//     myElment.classList.remove("is-invalid");
// }

// sessionStorage.setItem("eng","mohamed");

function edit(index) {
  productNameInput.value = productList[index].code;
  productPriceInput.value = productList[index].price;
  productCategoryInput.value = productList[index].category;
  productDescInput.value = productList[index].desc;

  addbtn.classList.add("d-none");
  updatebtn.classList.remove("d-none");
  myIndex = index;

  productNameInput.classList.add("is-valid");
  productPriceInput.classList.add("is-valid");
  productCategoryInput.classList.add("is-valid");
  productDescInput.classList.add("is-valid");
}
function update() {
  if (
    productNameInput.classList.contains("is-valid") &&
    productPriceInput.classList.contains("is-valid") &&
    productCategoryInput.classList.contains("is-valid") &&
    productDescInput.classList.contains("is-valid")
  ) {
    productList[myIndex].code = productNameInput.value;
    productList[myIndex].price = productPriceInput.value;
    productList[myIndex].category = productCategoryInput.value;
    productList[myIndex].desc = productDescInput.value;
    localStorage.setItem("products", JSON.stringify(productList));
    display();
    clear();
    addbtn.classList.remove("d-none");
    updatebtn.classList.add("d-none");
  } else {
    window.alert("data is not valid");
  }
}

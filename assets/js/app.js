
const cl = console.log;

const restForm = document.getElementById('restForm');

const foodnameControl = document.getElementById('foodname');
const categoryControl = document.getElementById('category');
const priceControl = document.getElementById('price');
const quantityControl = document.getElementById('quantity');
const restaurantControl = document.getElementById('restaurant');

const restContainer = document.getElementById('restContainer');

const submitbtn = document.getElementById('submitbtn');
const updatebtn = document.getElementById('updatebtn');


let restArr = [

    {
        restID: 1,
        foodname: "Pizza",
        category: "Fast Food",
        price: 250,
        quantity: 10,
        restaurant: "Food Hub"
    },

    {
        restID: 2,
        foodname: "Burger",
        category: "Fast Food",
        price: 120,
        quantity: 15,
        restaurant: "Burger Point"
    },

    {
        restID: 3,
        foodname: "Pasta",
        category: "Italian",
        price: 180,
        quantity: 8,
        restaurant: "Italian Corner"
    },

    {
        restID: 4,
        foodname: "Biryani",
        category: "Main Course",
        price: 200,
        quantity: 12,
        restaurant: "Royal Kitchen"
    }

];


// READ

function createTable(arr){

    let result = "";

    arr.forEach((food, i)=>{

        result += `
        
        <tr>
            <td>${i+1}</td>
            <td>${food.foodname}</td>
            <td>${food.category}</td>
            <td>${food.price}</td>
            <td>${food.quantity}</td>
            <td>${food.restaurant}</td>

            <td>
                <button class="btn btn-primary"
                data-id="${food.restID}"
                onclick="onEdit(this)">
                <i class="fa-solid fa-pen-to-square"></i>
                </button>
            </td>

            <td>
                <button class="btn btn-danger"
                data-id="${food.restID}"
                onclick="onDelete(this)">
                <i class="fa-solid fa-trash"></i>
                </button>
            </td>

        </tr>`;

    });

    restContainer.innerHTML = result;

}

createTable(restArr);


// CREATE

function onFoodAdd(eve){

    eve.preventDefault();

    let foodObj = {

        restID: Date.now(),
        foodname: foodnameControl.value,
        category: categoryControl.value,
        price: priceControl.value,
        quantity: quantityControl.value,
        restaurant: restaurantControl.value

    };

    restArr.push(foodObj);

    createTable(restArr);

    restForm.reset();

}

restForm.addEventListener('submit', onFoodAdd);


// EDIT

function onEdit(ele){

    let EDIT_ID = ele.getAttribute('data-id');

    let EDIT_OBJ = restArr.find(food=>{
        return food.restID == EDIT_ID;
    });

    if(!EDIT_OBJ) return;

    foodnameControl.value = EDIT_OBJ.foodname;
    categoryControl.value = EDIT_OBJ.category;
    priceControl.value = EDIT_OBJ.price;
    quantityControl.value = EDIT_OBJ.quantity;
    restaurantControl.value = EDIT_OBJ.restaurant;

    restForm.setAttribute('edit-id', EDIT_ID);

    submitbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');

}


// UPDATE

function onFoodUpdate(){

    let UPDATE_ID = restForm.getAttribute('edit-id');

    let UPDATED_OBJ = {

        restID: Number(UPDATE_ID),
        foodname: foodnameControl.value,
        category: categoryControl.value,
        price: priceControl.value,
        quantity: quantityControl.value,
        restaurant: restaurantControl.value

    };

    let getIndex = restArr.findIndex(food=>{
        return food.restID == UPDATE_ID;
    });

    if(getIndex !== -1){

        restArr[getIndex] = UPDATED_OBJ;

        createTable(restArr);

        restForm.reset();

        submitbtn.classList.remove('d-none');
        updatebtn.classList.add('d-none');

        restForm.removeAttribute('edit-id');

    }

}

updatebtn.addEventListener('click', onFoodUpdate);


// DELETE

function onDelete(ele){

    let getConfirm = confirm('Are you sure you want to delete this food item?');

    if(getConfirm){

        let DELETE_ID = ele.getAttribute('data-id');

        let getIndex = restArr.findIndex(food=>{
            return food.restID == DELETE_ID;
        });

        if(getIndex !== -1){

            restArr.splice(getIndex, 1);

            createTable(restArr);

        }

    }

}

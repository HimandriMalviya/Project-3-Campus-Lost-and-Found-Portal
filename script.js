const loginContainer =
document.getElementById("loginContainer");

const appContainer =
document.getElementById("appContainer");

const itemsContainer =
document.getElementById("itemsContainer");

let items =
JSON.parse(localStorage.getItem("items")) || [];

function login(){

    const name =
    document.getElementById("name").value;

    const department =
    document.getElementById("department").value;

    const contact =
    document.getElementById("contact").value;

    if(name === "" ||
       department === "" ||
       contact === ""){

        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("loggedIn", true);

    loginContainer.style.display = "none";

    appContainer.style.display = "block";

    displayItems();
}

function logout(){

    localStorage.removeItem("loggedIn");

    loginContainer.style.display = "block";

    appContainer.style.display = "none";
}

if(localStorage.getItem("loggedIn")){

    loginContainer.style.display = "none";

    appContainer.style.display = "block";

    displayItems();
}

function addItem(){

    const itemName =
    document.getElementById("itemName").value;

    const itemDescription =
    document.getElementById("itemDescription").value;

    const itemLocation =
    document.getElementById("itemLocation").value;

    const itemImage =
    document.getElementById("itemImage").value;

    const itemStatus =
    document.getElementById("itemStatus").value;

    if(itemName === "" ||
       itemDescription === "" ||
       itemLocation === ""){

        alert("Please fill all fields");
        return;
    }

    const item = {

        itemName,
        itemDescription,
        itemLocation,

        itemImage:
        itemImage ||
        "images/noimage.png",

        itemStatus
    };

    items.push(item);

    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );

    clearForm();

    displayItems();
}

function displayItems(filteredItems = items){

    itemsContainer.innerHTML = "";

    filteredItems.forEach((item,index)=>{

        itemsContainer.innerHTML += `

        <div class="item-card">

            <img src="${item.itemImage}"

                 onerror="this.src='images/noimage.png'">

            <h3>${item.itemName}</h3>

            <p>${item.itemDescription}</p>

            <p>
            <strong>Location:</strong>
            ${item.itemLocation}
            </p>

            <p class="status ${item.itemStatus.toLowerCase()}">
            ${item.itemStatus}
            </p>

            <div class="card-buttons">

                <button class="claim-btn"
                        onclick="claimItem('${item.itemName}')">

                    Claim

                </button>

                <button class="delete-btn"
                        onclick="deleteItem(${index})">

                    Delete

                </button>

            </div>

        </div>
        `;
    });
}

function claimItem(itemName){

    alert(
        "Claim Request Sent For: " + itemName
    );
}

function deleteItem(index){

    items.splice(index,1);

    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );

    displayItems();
}

function searchItems(){

    const searchText =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    const filteredItems = items.filter(item =>

        item.itemName.toLowerCase().includes(searchText) ||

        item.itemDescription.toLowerCase().includes(searchText) ||

        item.itemLocation.toLowerCase().includes(searchText)
    );

    displayItems(filteredItems);
}

function clearForm(){

    document.getElementById("itemName").value = "";

    document.getElementById("itemDescription").value = "";

    document.getElementById("itemLocation").value = "";

    document.getElementById("itemImage").value = "";
}
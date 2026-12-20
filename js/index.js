// Element selection
const form_add_resource = document.getElementById("form_add_resource");
const add_resource_btn = document.getElementById("add_resource_btn");
const close_form_btn = document.getElementById("close_form");

// Unique id (temporary)
let id_count = 0;

// Event listeners
add_resource_btn.addEventListener("click", display_add_resource_form);
close_form_btn.addEventListener("click", close_add_resource_form)


// Functions
function display_add_resource_form() {
    form_add_resource.classList.remove("hidden");
}

function close_add_resource_form() {
    form_add_resource.classList.add("hidden");
}

// Adding resources logic
const resources = [];

// Event listener for Add button
const save_btn = document.getElementById("save_btn");

save_btn.addEventListener("click", create_resource2);

// Parameter "access" means link/file, the way we get to interact with the resource
function create_resource2() {
    const name = document.getElementById("name").value;
    const description = document.getElementById("desc").value;
    const access = document.getElementById("link").value;

    // Add 1 to the id_count
    id_count++;

    const resource = {
        id: id_count,
        name: name,
        description: description,
        access: access
    }

    resources.unshift(resource);

    close_add_resource_form()

    display_resource()
}

// Adding it to the DOM
function displayResource() {
    const container = document.getElementById("add_resource_btn");

    const new_resource = resources[0]

    const HTML_resource = `
        <div class="card size-70 rounded-lg shadow-xl">
            <div id="image" class="h-45 bg-[url(/imgs/placeholderimg.jpg)] bg-no-repeat bg-cover relative">
                <button class="menu_btn text-red-700 absolute top-2 right-2 bg-amber-300">3 dots</button>
                <div class="option_menu bg-white flex flex-col relative top-10 left-50 z-20 w-30 rounded-md shadow-md hidden">
                    <button class="edit_card_btn hover:bg-gray-900 hover:text-white cursor-pointer">Edit</button>
                    <button class="hover:bg-gray-900 hover:text-white cursor-pointer">Option 2</button>
                    <button class="hover:bg-gray-900 hover:text-white cursor-pointer">Option 3</button>
                    <button class="detele_card_btn hover:bg-gray-900 hover:text-white cursor-pointer">Delete</button>
                </div>
            </div>
            <div class="px-3 py-2">
                <div class="flex justify-between">
                    <h1 class="card-title">${new_resource.name}</h1>
                    <button class="bg-amber-300"><a href="${new_resource.access}" target="_blank" class="card-access">Open</a></button>
                </div>
                <p class="text-gray-400 card-description">${new_resource.description}</p>
            </div>
        </div>`
        
    container.insertAdjacentHTML('afterend', HTML_resource);
}

// Option menu
const card_container = document.getElementById("card_container")

card_container.addEventListener("click", (event) => {
    if (event.target.classList.contains("menu_btn")) {
        const target_card = event.target.closest(".card");
        const target_card_menu = target_card.querySelector(".option_menu");

        target_card_menu.classList.toggle("hidden");
    } else if (event.target.classList.contains("detele_card_btn")) {
        const target_card = event.target.closest(".card");
        target_card.remove();
    } else if (event.target.classList.contains("edit_card_btn")) {
        const CCC = card_container.children;
        const target_card = event.target.closest(".card");
        [current_selected_resource, current_target_card] = display_edit_resource_form(CCC, target_card);
    }
})

// Edit resource logic
const edit_resource_form = document.getElementById("form_edit_resource");
const update_btn = document.getElementById("update_btn");
const close_edit_form = document.getElementById("close_edit_form");

update_btn.addEventListener("click", update_resource);
close_edit_form.addEventListener("click", close_edit_resource_form);

const name_input = edit_resource_form.querySelector("#name");
const desc_input = edit_resource_form.querySelector("#desc");
const link_input = edit_resource_form.querySelector("#link");

// Functions
function display_edit_resource_form(children, target) {
    edit_resource_form.classList.remove("hidden");

    const card_index = Array.from(children).indexOf(target);

    const resource = resources[card_index - 1];
    
    name_input.value = resource.name;
    desc_input.value = resource.description;
    link_input.value = resource.access;
    
    return [resource, target];
}

let current_selected_resource;
let current_target_card;

function update_resource() {
    current_selected_resource.name = name_input.value;
    current_selected_resource.description = desc_input.value;
    current_selected_resource.access = link_input.value;

    current_target_card.querySelector(".card-title").textContent = name_input.value;
    current_target_card.querySelector(".card-description").textContent = desc_input.value;
    current_target_card.querySelector(".card-access").setAttribute('href', link_input.value);

    current_selected_resource = null;
    current_target_card = null;

    close_edit_resource_form();
}

function close_edit_resource_form() {
    edit_resource_form.classList.add("hidden");
}

// ---------- FROM HERE ON WE'LL USE FASTAPI ----------

// Load resources
fetchResources();

async function fetchResources() {
    try {
        const response = await fetch(`http://127.0.0.1:8000/resources/`);

        if (!response.ok) {
            throw new Error("Could not fetch resources");
        }

        const data = await response.json()
        data.forEach(display_resource)

    } catch(error) {
        console.error(error);
    }
}

function display_resource(data) {
    const container = document.getElementById("add_resource_btn");

    const HTML_resource = `
        <div class="card size-70 rounded-lg shadow-xl" id="${data.id}">
            <div id="image" class="h-45 bg-[url(/imgs/placeholderimg.jpg)] bg-no-repeat bg-cover relative">
                <button class="menu_btn text-red-700 absolute top-2 right-2 bg-amber-300">3 dots</button>
                <div class="option_menu bg-white flex flex-col relative top-10 left-50 z-20 w-30 rounded-md shadow-md hidden">
                    <button class="edit_card_btn hover:bg-gray-900 hover:text-white cursor-pointer">Edit</button>
                    <button class="hover:bg-gray-900 hover:text-white cursor-pointer">Option 2</button>
                    <button class="hover:bg-gray-900 hover:text-white cursor-pointer">Option 3</button>
                    <button class="detele_card_btn hover:bg-gray-900 hover:text-white cursor-pointer">Delete</button>
                </div>
            </div>
            <div class="px-3 py-2">
                <div class="flex justify-between">
                    <h1 class="card-title">${data.name}</h1>
                    <button class="bg-amber-300"><a href="${data.access}" target="_blank" class="card-access">Open</a></button>
                </div>
                <p class="text-gray-400 card-description">${data.description}</p>
            </div>
        </div>`
        
    container.insertAdjacentHTML('afterend', HTML_resource);
}

async function createResources(resource) {
    try {
        const response = 1
    } catch(error) {
        console.error(error);
    }
}

// Here we'll build the Object to later pass it in display_resource()
function create_resource() {
    const name = document.getElementById("name").value;
    const description = document.getElementById("desc").value;
    const access = document.getElementById("link").value;

    new_resource = {
        "name": name,
        "description": description,
        "access": access
    }


}


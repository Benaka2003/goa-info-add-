// Array
let places = ["baga", "calangute", "anjuna", "vagator"];

// Show places on load
showPlaces();

function showPlaces() {
    let list = document.getElementById("placeList");
    list.innerHTML = "";

    for (let i = 0; i < places.length; i++) {
        let li = document.createElement("li");
        li.innerText = places[i];
        list.appendChild(li);
    }
}

// ADD place
function addPlace() {
    let input = document.getElementById("placeInput").value.toLowerCase().trim();
    let output = document.getElementById("output");

    if (input === "") {
        output.innerText = "❌ Enter a place name";
        output.style.color = "red";

    } else if (places.includes(input)) {
        output.innerText = "⚠️ Place already exists";
        output.style.color = "orange";

    } else {
        places.push(input);
        output.innerText = "✅ Place added";
        output.style.color = "green";
        showPlaces();
    }
}

// REMOVE place
function removePlace() {
    let input = document.getElementById("placeInput").value.toLowerCase().trim();
    let output = document.getElementById("output");

    let index = places.indexOf(input);

    if (index === -1) {
        output.innerText = "❌ Place not found";
        output.style.color = "red";

    } else {
        places.splice(index, 1);
        output.innerText = "🗑️ Place removed";
        output.style.color = "purple";
        showPlaces();
    }
}

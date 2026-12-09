alert("Welcome to Varshora Studios!");

document.getElementById("year").innerHTML =
    new Date().getFullYear();

let hour = new Date().getHours();

if (hour < 12) {
    document.getElementById("home").innerHTML +=
        "<p>Good Morning!</p>";
}
else {
    document.getElementById("home").innerHTML +=
        "<p>Welcome! Have a Nice Day!</p>";
}

// Services
let services = [
    "Wedding Photography",
    "Birthday Photography",
    "Portrait Photography",
    "Event Photography",
    "Product Photography",
    "Pre-Wedding Shoot"
];

let result = "";

for (let i = 0; i < services.length; i++) {
    result += "<h3>" + services[i] + "</h3>";
}

document.getElementById("productContainer").innerHTML = result;

// Form
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    if (name == "") {
        document.getElementById("formMessage").innerHTML =
            "Please enter your name";
    }
    else {
        document.getElementById("formMessage").innerHTML =
            "Thank you for contacting us!";
    }
});
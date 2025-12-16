// ===== LOGIN SYSTEM (DEMO) =====
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "admin@gmail.com" && password === "1234") {
        alert("Login Successful");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password");
    }
}

// ===== KULFI MANAGEMENT =====
let kulfiList = [];

function addKulfi() {
    let flavour = document.getElementById("flavour").value;
    let price = document.getElementById("price").value;

    if (flavour === "" || price === "") {
        alert("Please fill all fields");
        return;
    }

    kulfiList.push({ flavour, price });
    showKulfi();

    document.getElementById("flavour").value = "";
    document.getElementById("price").value = "";
}

function showKulfi() {
    let table = document.getElementById("kulfiTable");
    table.innerHTML = "";

    kulfiList.forEach((item, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.flavour}</td>
                <td>₹${item.price}</td>
                <td>
                    <button onclick="deleteKulfi(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteKulfi(index) {
    kulfiList.splice(index, 1);
    showKulfi();
}

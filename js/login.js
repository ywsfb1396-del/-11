
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let loginbtn = document.querySelector("#Sign-in");

let storedemail = localStorage.getItem("email");
let storedPassword = localStorage.getItem("password");

loginbtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (email.value === "" || password.value === "") {
        alert("Please fill data");
    } else {
        if (
            storedemail &&
            storedPassword &&
            storedemail.trim() === email.value.trim() &&
            storedPassword.trim() === password.value.trim()
        ) {
            setTimeout(() => {
                window.location = "index.html";
            }, 1500);
        } else {
            alert("email or Password is incorrect");
        }
    }
});
// ////////////////////////////////////////////////////////////////////
let rememberMe = document.querySelector("#rememberMe");

loginbtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (username.value === "" || password.value === "") {
        alert("Please fill data");
        return;
    }

    if (
        username.value === localStorage.getItem("username") &&
        password.value === localStorage.getItem("password")
    ) {

        if (rememberMe.checked) {
            localStorage.setItem("rememberMe", "true");
        }

        window.location.href = "index.html";

    } else {
        alert("Username or Password is incorrect");
    }
});

if (localStorage.getItem("rememberMe") === "true") {
    console.log("User is remembered");
}
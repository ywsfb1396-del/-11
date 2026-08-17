let username = document.querySelector("#Username");
let lastname = document.querySelector("#lastname");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

let registerbtn = document.querySelector("#Sign-up");

registerbtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (
        username.value === "" ||
        lastname.value === "" ||
        email.value === "" ||
        password.value === ""
    ) {
        alert("Please fill data");
    } else {

        let fullname = username.value + " " + lastname.value;

        localStorage.setItem("username", fullname);
        localStorage.setItem("lastname", lastname.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);

        alert("Account created successfully!");

        setTimeout(() => {
            window.location = "login.html";
        }, 1500);
    }
});
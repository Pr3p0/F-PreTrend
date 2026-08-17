function registerUser() {

    var name = document.getElementById("registerName").value;
    var email = document.getElementById("registerEmail").value;
    var password = document.getElementById("registerPassword").value;

    if (name == "" || email == "" || password == "") {

        alert("Please fill in all fields.");

    } else {

        alert("Account created successfully!");

        window.location.href = "login.html";
    }
}
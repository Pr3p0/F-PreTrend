function loginUser() {

    var email = document.getElementById("loginEmail").value;
    var password = document.getElementById("loginPassword").value;

    if (email == "" || password == "") {

        alert("Please fill in all fields.");

    } else {

        alert("Login successful!");

        window.location.href = "index1.html";
    }
}
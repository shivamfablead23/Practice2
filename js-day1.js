function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Name validation
    if (name == "") {
        alert("Please enter your name");
        return false;
    }

    // Email validation
    if (email == "") {
        alert("Please enter your email");
        return false;
    }

    // Password validation
    if (password.length < 8) {
        alert("Password must be at least 8 characters");
        return false;
    }

    alert("Form submitted successfully!");

    return true;
}
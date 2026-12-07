function validateForm() {
  var user = document.getElementById("user").value.trim();
  var email = document.getElementById("email").value.trim();
  var pass = document.getElementById("pass").value;
  var confirm = document.getElementById("confirm").value;
  var alert = document.getElementById("alert");

  if (user == "" || email == "" || pass == "" || confirm == "") {
    alert.innerHTML = "Enter Data";
    return false;
  } else if (!isNaN(user)) {
    alert.innerHTML = "Name Must Be Text";
    return false;
  } else if (!email.includes("@") || !email.includes(".")) {
    alert.innerHTML = "Enter Valid Email";
    return false;
  } else if (pass.length < 8) {
    alert.innerHTML = "Password Must Be 8 Characters Or More";
    return false;
  } else if (pass != confirm) {
    alert.innerHTML = "Passwords Do Not Match";
    return false;
  } else {
    alert.innerHTML = "";
    return true;
  }
}

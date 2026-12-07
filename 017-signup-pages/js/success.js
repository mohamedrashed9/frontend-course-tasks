var params = new URLSearchParams(window.location.search);
var email = params.get("email");

if (email) {
  document.getElementById("userEmail").textContent = email;
}

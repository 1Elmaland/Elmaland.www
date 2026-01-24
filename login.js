function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;

  if (u && p) {
    window.location.href = "home.html";
  } else {
    alert("Bilgileri doldur");
  }
}

function logout() {
  window.location.href = "index.html";
}

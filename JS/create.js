const API_URL = "https://6637119b288fedf6937f52ed.mockapi.io/users";
let myForm = document.getElementById("createForm");

myForm.addEventListener("submit", async (e) => {
  try {
    e.preventDefault();
    let data = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      mobile: document.getElementById("mobile").value,
      address: {
        state: document.getElementById("state").value,
        city: document.getElementById("city").value,
        zipcode: document.getElementById("zipcode").value,
      },
    };

    let value = await fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(data),
    });

    if (value.status === 201) {
      window.location.href = "/";
    } else {
      alert(`${value.status} - ${value.statusText}`);
    }
  } catch (e) {
    console.error(e);
  }
});

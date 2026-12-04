function saludarUsuario() {
  const welcomeNameInput = document.getElementById("welcomeNameInput");
  const welcomeNameButtom = document.getElementById("welcomeButton");
  const welcomeMessageP = document.createElement("p");
  welcomeNameButtom.parentElement.append(welcomeMessageP);

  welcomeNameButtom.addEventListener("click", (e) => {
    const nameUser = welcomeNameInput.value.trim();

    if (nameUser == "") {
      welcomeMessageP.textContent = "El campo no puede estar vacío";
      welcomeMessageP.style = "color: red";
      welcomeNameInput.focus();
      return;
    }

    welcomeMessageP.style = "color: black";
    welcomeMessageP.textContent = "Bienvenido a SmartAgenda, " + nameUser.toUpperCase();
  });
}

saludarUsuario();

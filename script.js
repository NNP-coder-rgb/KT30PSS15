let formElement = document.querySelector("#form");
let inputMail = document.querySelector("#input-mail");
let inputPassword = document.querySelector("#input-password");
let inputRePassword = document.querySelector("#input-re-password");

formElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const mail = inputMail.value.trim();
  const password = inputPassword.value.trim();
  const rePassword = inputRePassword.value.trim();

  const user = {
    mail: mail,
    password: password,
    rePassword: rePassword,
  };

  console.log(user);
});

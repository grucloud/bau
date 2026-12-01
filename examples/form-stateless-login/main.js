import Bau from "@grucloud/bau";
const bau = Bau();
const { div, h1, form, label, input, button } = bau.tags;

// No state: the values are read from the form's inputs, by their name
const onsubmit = (event) => {
  // Don't let the browser send the form and reload the page
  event.preventDefault();
  const { username, password } = event.target;
  alert(`Username: ${username.value}  password ${password.value}`);
  // Clear the password, keep the username
  password.value = "";
};

const App = () =>
  form(
    { name: "loginform", onsubmit },
    h1("Form stateless example"),
    div(
      label({ for: "username" }, "Username"),
      input({
        id: "username",
        name: "username",
        autocomplete: "username",
      })
    ),
    div(
      label({ for: "password" }, "Password"),
      input({
        id: "password",
        name: "password",
        type: "password",
        autocomplete: "current-password",
      })
    ),
    div(button({ type: "submit" }, "Login"))
  );

document.getElementById("app").replaceChildren(App({}));

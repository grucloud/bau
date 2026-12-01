import Bau from "@grucloud/bau";
const bau = Bau();
const { div, h1, form, label, input, button } = bau.tags;

const usernameState = bau.state("");
const passwordState = bau.state("");

const inputOnInput = (state) => (event) => (state.val = event.target.value);

// Called on the Login button or the Enter key
const onsubmit = (event) => {
  // Don't let the browser send the form and reload the page
  event.preventDefault();
  alert(`Username: ${usernameState.val}, password ${passwordState.val}`);
};

const App = () =>
  form(
    { onsubmit },
    h1("Form example"),
    div(
      label({ for: "username" }, "Username"),
      input({
        id: "username",
        autocomplete: "username",
        value: usernameState,
        oninput: inputOnInput(usernameState),
      })
    ),
    div(
      label({ for: "password" }, "Password"),
      input({
        id: "password",
        type: "password",
        autocomplete: "current-password",
        value: passwordState,
        oninput: inputOnInput(passwordState),
      })
    ),
    div(button({ type: "submit" }, "Login"))
  );

document.getElementById("app").replaceChildren(App({}));

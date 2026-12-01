import Bau from "@grucloud/bau";
const bau = Bau();
const { div, h1, span } = bau.tags;

// State creation
const dataState = bau.state("");
const loadingState = bau.state(false);
const errorState = bau.state(false);

async function fetchJSON(request) {
  try {
    loadingState.val = true;
    const response = await fetch(request, {});
    if (response.ok) {
      const json = await response.json();
      dataState.val = json;
    } else {
      errorState.val = response;
    }
  } catch (error) {
    errorState.val = error;
  } finally {
    loadingState.val = false;
  }
}

const App = () => {
  // Do not await here
  fetchJSON(`https://api.github.com/repos/grucloud/bau`);
  return div(h1("Fetch Data example"), () => {
    const error = errorState.val;
    if (error) {
      // A response with an error status, or a network error thrown by fetch
      return span(
        "Error Loading Data: ",
        error instanceof Response
          ? `status ${error.status} status text: ${error.statusText}`
          : error.message
      );
    } else if (loadingState.val) {
      return div("Loading");
    } else {
      return div("Star Count: ", dataState.val.stargazers_count);
    }
  });
};

document.getElementById("app").replaceChildren(App({}));

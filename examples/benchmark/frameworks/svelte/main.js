// The svelte keyed implementation of js-framework-benchmark, by Stefan Krause
// and contributors, Apache License 2.0:
// https://github.com/krausest/js-framework-benchmark/blob/5ae24598dffd95ae1cc7685bbd14fe7f5eacc2cd/frameworks/keyed/svelte/src/main.js
// Changed: mounted on #app.
import { mount } from "svelte";
import Main from "./Main.svelte";

mount(Main, {
  target: document.querySelector("#app"),
});

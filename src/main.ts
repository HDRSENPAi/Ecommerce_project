import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import * as helpers from "./assets/Scripts/functions";
import * as regexes from "./assets/Scripts/Regular_Expressions";
import directives from "./assets/Scripts/directives";

import "normalize.css";

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue-3/dist/bootstrap-vue-3.css";

import BootstrapVue3 from "bootstrap-vue-3";

// Font Awesome setup
import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

// Import icons you want
import { faUser, faCar } from "@fortawesome/free-solid-svg-icons";

library.add(faUser, faCar);

const app = createApp(App);

for (const [key, fn] of Object.entries(helpers)) {
  app.config.globalProperties[`$${key}`] = fn;
}

for (const [key, regex] of Object.entries(regexes)) {
  app.config.globalProperties[`$${key}`] = regex;
}

app.component("font-awesome-icon", FontAwesomeIcon);
app.use(store);
app.use(directives);
app.use(router);
app.use(BootstrapVue3);
app.mount("#app");

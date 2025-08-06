import {
  createRouter,
  createWebHistory,
  RouteLocationNormalizedLoadedGeneric,
  RouteRecordRaw,
} from "vue-router";

// project pages:
import Home from "../pages/Home/Home.vue";
import Keyboard from "../pages/Keyboard/Keyboard.vue";
import Keycaps from "../pages/Keycaps/Keycaps.vue";
import Deskmats from "../pages/Deskmats/Deskmats.vue";

// products pages
import xxNineNineMarkIIKeyboard from "../pages/Home/pages/xxNineNineMarkIIKeyboard/xxNineNineMarkIIKeyboard.vue";
import krakenDeskmat from "../pages/Home/pages/krakenDeskmat/krakenDeskmat.vue";
import zxNineKeyboard from "../pages/Home/pages/zxNineKeyboard/zxNineKeyboard.vue";
import XXFiveNineKeyboard from "../pages/Keyboard/pages/XXFiveNineKeyboard/XXFiveNineKeyboard.vue";
import grrDeskmat from "../pages/Deskmats/pages/GRR_Product/GRR_Product.vue";
import xxZeroOneMetalKeycap from "../pages/Keycaps/pages/XXZeroOneMetalKEYCAP/XXZeroOneMetalKEYCAP.vue";
import XXZeroTwoMetalKEYCAP from "../pages/Keycaps/pages/XXZeroTwoMetalKEYCAP/XXZeroTwoMetalKEYCAP.vue";

// CheckOut page:
import checkOut from "@/components/productPage_component/checkOut.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/Home",
    name: "Home",
    component: Home,
  },
  {
    path: "/Keyboard",
    name: "Keyboard",
    component: Keyboard,
  },
  {
    path: "/Keycaps",
    name: "Keycaps",
    component: Keycaps,
  },
  {
    path: "/Deskmats",
    name: "Deskmats",
    component: Deskmats,
  },
  {
    path: "/xxNineNineMarkIIKeyboard",
    name: "xxNineNineMarkIIKeyboard",
    component: xxNineNineMarkIIKeyboard,
  },
  {
    path: "/krakenDeskmat",
    name: "krakenDeskmat",
    component: krakenDeskmat,
  },
  {
    path: "/zxNineKeyboard",
    name: "zxNineKeyboard",
    component: zxNineKeyboard,
  },
  {
    path: "/XXFiveNineKeyboard",
    name: "XXFiveNineKeyboard",
    component: XXFiveNineKeyboard,
  },
  {
    path: "/grrDeskmat",
    name: "grrDeskmat",
    component: grrDeskmat,
  },
  {
    path: "/xxZeroOneMetalKeycap",
    name: "xxZeroOneMetalKeycap",
    component: xxZeroOneMetalKeycap,
  },
  {
    path: "/XXZeroTwoMetalKEYCAP",
    name: "XXZeroTwoMetalKEYCAP",
    component: XXZeroTwoMetalKEYCAP,
  },
  {
    path: "/checkOut",
    name: "checkOut",
    component: checkOut,
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/Home",
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 };
  },
});

let prevRoute: RouteLocationNormalizedLoadedGeneric | null = null;

router.beforeEach((to, from, next) => {
  prevRoute = from;
  next();
});

export const getPreviousRoute = () => prevRoute;

export default router;

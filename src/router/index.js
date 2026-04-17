import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Login from "../pages/Login.vue";
import MovieDetails from "../pages/MovieDetails.vue";

import Watchlist from "../pages/Watchlist.vue";
import Coming from "../pages/Coming.vue";
import Friends from "../pages/Friends.vue";
import Parties from "../pages/Parties.vue";
import Settings from "../pages/Settings.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/login", component: Login },
  { path: "/movie/:id", component: MovieDetails },

  { path: "/watchlist", component: Watchlist },
  { path: "/coming", component: Coming },
  { path: "/friends", component: Friends },
  { path: "/parties", component: Parties },
  { path: "/settings", component: Settings }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;

import { createRouter, createWebHistory } from "vue-router";
import IndexPage from "../pages/index.vue";
import SkillsPage from "../pages/skills.vue";
import ProjetsPage from "../pages/projets.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: IndexPage,
  },
  {
    path: "/skills",
    name: "Skills",
    component: SkillsPage,
  },
  {
    path: "/projets",
    name: "Projets",
    component: ProjetsPage,
  },
];

const router = createRouter({
  history: createWebHistory("/"),
  routes,
});

export default router;

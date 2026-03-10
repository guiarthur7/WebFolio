import { createRouter, createWebHistory } from "vue-router";
import IndexPage from "../pages/index.vue";
import SkillsPage from "../pages/skills.vue";
import ContactPage from "../pages/contact.vue";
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
    path: "/contact",
    name: "Contact",
    component: ContactPage,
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

import { createRouter, createWebHistory } from "vue-router";
import DisplayView from "../views/DisplayView.vue";

const routes = [
    {
        path: "/:code",
        name: "display",
        component: DisplayView,
        props: true,
    },
    {
        path: "/",
        redirect: "/default",
    },
    {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        redirect: "/default",
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;

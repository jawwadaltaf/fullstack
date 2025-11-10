import { createRouter, createWebHistory } from 'vue-router'

//basic files
import firstPage from './components/pages/myFirstVuePage.vue'
import newRoutePage from './components/pages/newRoutePage.vue'
import hooks from './components/pages/basic/hooks.vue'
import mehtods from './components/pages/basic/mehtods.vue'
import login from './admin/pages/login.vue'
import home from './admin/pages/home.vue'
import posts from './admin/pages/posts.vue'


const routes = [
        //project routes
    {
        path: '/login',
        component: login,
        name: 'login',
    },
    {
        path: '/home',
        component: home,
        name: 'home',
    },
    {
        path: '/posts',
        component: posts,
        name: 'posts',
    },
        //basic routes
    {
        path: '/my-first-page',
        component: firstPage,
        name: 'firstpage',
    },
    {
        path: '/new-route',
        component: newRoutePage,
        name: 'newroute',
    },
    //vue hooks
    {
        path: '/hooks',
        component: hooks,
        name: 'hooks',
    },
    {
        path: '/methods',
        component: mehtods,
        name: 'methods',
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})
export default router
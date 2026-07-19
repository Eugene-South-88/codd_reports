import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import HomePage from '../pages/HomePage.vue'
import AnalyticsPage from '../pages/AnalyticsPage.vue'
import { auth } from '../firebase'
import { useAuth } from '../composables/useAuth'

const routes = [
    {
        path: '/',
        component: MainLayout,
        children: [
            {
                path: '',
                name: 'home',
                component: HomePage
            },
            {
                path: 'analytics',
                name: 'analytics',
                component: AnalyticsPage,
                meta: {
                    requiresAuth: true,
                    requiresAnalyticsAccess: true
                }
            }
        ]
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior: () => ({ left: 0, top: 0 })
})

router.beforeEach(async (to) => {
    const { waitForAuthReady } = useAuth()
    await waitForAuthReady()

    const user = auth.currentUser

    if (to.meta.requiresAuth && !user) {
        return { name: 'home' }
    }

    if (to.meta.requiresAnalyticsAccess) {
        const allowedUid = '7ufTDyNpkScXU25FpAwfyaThGFv2'

        if (user.uid !== allowedUid) {
            return { name: 'home' }
        }
    }

    return true
})

export default router
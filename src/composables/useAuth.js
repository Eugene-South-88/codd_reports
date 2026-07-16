import { computed, reactive } from 'vue'
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
} from 'firebase/auth'

import { auth } from '../firebase'

const state = reactive({
    user: null,
    isReady: false,
    isLoading: false
})

let initialized = false

function buildDisplayName(user) {
    if (!user) {
        return ''
    }

    if (user.displayName) {
        return user.displayName
    }

    return user.email ?? 'Пользователь'
}

export function useAuth() {
    if (!initialized) {
        onAuthStateChanged(auth, (user) => {
            state.user = user
            state.isReady = true
        })

        initialized = true
    }

    const isAuthenticated = computed(() => Boolean(state.user))
    const displayName = computed(() => buildDisplayName(state.user))

    async function login(email, password) {
        state.isLoading = true

        try {
            await signInWithEmailAndPassword(auth, email, password)
        } finally {
            state.isLoading = false
        }
    }

    async function logout() {
        await signOut(auth)
    }

    return {
        state,
        isAuthenticated,
        displayName,
        login,
        logout
    }
}
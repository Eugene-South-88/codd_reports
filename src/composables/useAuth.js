import { computed, reactive } from 'vue'
import {
    onIdTokenChanged,
    signInWithEmailAndPassword,
    signOut
} from 'firebase/auth'

import { auth } from '../firebase'

const state = reactive({
    user: null,
    idToken: '',
    isReady: false,
    isLoading: false
})

let initialized = false
let readyPromise = null
let resolveReadyPromise = null

function createReadyPromise() {
    readyPromise = new Promise((resolve) => {
        resolveReadyPromise = resolve
    })
}

createReadyPromise()

function buildDisplayName(user) {
    if (!user) {
        return ''
    }

    if (user.displayName) {
        return user.displayName
    }

    return user.email ?? 'Пользователь'
}

async function syncAuthState(user) {
    state.user = user
    state.idToken = user ? await user.getIdToken() : ''
    state.isReady = true

    if (resolveReadyPromise) {
        resolveReadyPromise()
        resolveReadyPromise = null
    }
}

export function useAuth() {
    if (!initialized) {
        onIdTokenChanged(auth, async (user) => {
            try {
                await syncAuthState(user)
            } catch (error) {
                console.error('Auth state sync error:', error)
                state.user = user
                state.idToken = ''
                state.isReady = true

                if (resolveReadyPromise) {
                    resolveReadyPromise()
                    resolveReadyPromise = null
                }
            }
        })

        initialized = true
    }

    const isAuthenticated = computed(() => Boolean(state.user))
    const displayName = computed(() => buildDisplayName(state.user))
    const currentUser = computed(() => state.user)
    const idToken = computed(() => state.idToken)

    async function waitForAuthReady() {
        if (state.isReady) {
            return
        }

        await readyPromise
    }

    async function login(email, password) {
        state.isLoading = true

        try {
            const credentials = await signInWithEmailAndPassword(auth, email, password)

            state.user = credentials.user
            state.idToken = await credentials.user.getIdToken()

            return credentials.user
        } finally {
            state.isLoading = false
        }
    }

    async function refreshIdToken(forceRefresh = false) {
        await waitForAuthReady()

        if (!auth.currentUser) {
            state.idToken = ''
            return ''
        }

        const token = await auth.currentUser.getIdToken(forceRefresh)
        state.idToken = token

        return token
    }

    async function logout() {
        await signOut(auth)
        state.user = null
        state.idToken = ''
    }

    return {
        state,
        currentUser,
        idToken,
        isAuthenticated,
        displayName,
        login,
        logout,
        refreshIdToken,
        waitForAuthReady
    }
}
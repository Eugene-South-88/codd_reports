import { httpClient } from './httpClient'
import { useAuth } from '../composables/useAuth'

const RESOURCE_PATH = '/electricians.json'

function buildWorkerLabel(item) {
    if (!item || typeof item !== 'object') {
        return ''
    }

    if (item.fullName) {
        return item.fullName
    }

    const parts = [item.surname, item.name, item.patronymic]
        .filter(Boolean)
        .map((value) => String(value).trim())
        .filter(Boolean)

    if (parts.length > 0) {
        return parts.join(' ')
    }

    if (item.surname) {
        return String(item.surname).trim()
    }

    return ''
}

function mapFirebaseDataToOptions(data) {
    if (!data || typeof data !== 'object') {
        return []
    }

    return Object.entries(data)
        .map(([id, item]) => {
            const label = buildWorkerLabel(item)

            if (!label) {
                return null
            }

            return {
                label,
                value: id,
                raw: item
            }
        })
        .filter(Boolean)
        .sort((a, b) => a.label.localeCompare(b.label, 'ru'))
}

export const workersApi = {
    async getAll() {
        const { waitForAuthReady, isAuthenticated, refreshIdToken } = useAuth()

        await waitForAuthReady()

        if (!isAuthenticated.value) {
            throw new Error('Пользователь не авторизован')
        }

        const token = await refreshIdToken()

        const data = await httpClient.request({
            method: 'GET',
            path: RESOURCE_PATH,
            authToken: token
        })

        console.log('RAW FIREBASE DATA:', data)

        const options = mapFirebaseDataToOptions(data)

        console.log('QSELECT OPTIONS:', options)

        return options
    }
}
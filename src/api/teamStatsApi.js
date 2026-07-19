import { httpClient } from './httpClient'
import { useAuth } from '../composables/useAuth'

const RESOURCE_PATH = '/reports.json'

function toDateKey(dateString) {
  if (!dateString || typeof dateString !== 'string') {
    return ''
  }

  const parts = dateString.split('.')

  if (parts.length !== 3) {
    return ''
  }

  const [day, month, year] = parts
  return `${year}-${month}-${day}`
}

export const teamStatsApi = {
  async save(payload) {
    const { waitForAuthReady, isAuthenticated, refreshIdToken, currentUser } = useAuth()

    await waitForAuthReady()

    if (!isAuthenticated.value) {
      throw new Error('Пользователь не авторизован')
    }

    const token = await refreshIdToken()

    const report = {
      ...payload,
      dateKey: payload.dateKey || toDateKey(payload.date),
      createdAt: new Date().toISOString(),
      createdBy: {
        uid: currentUser.value?.uid ?? '',
        email: currentUser.value?.email ?? ''
      }
    }

    return httpClient.request({
      method: 'POST',
      path: RESOURCE_PATH,
      body: report,
      authToken: token
    })
  }
}
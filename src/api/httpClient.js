const FIREBASE_BASE_URL = 'https://coddreposts-default-rtdb.europe-west1.firebasedatabase.app'

function buildUrl(path, authToken = '') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = new URL(`${FIREBASE_BASE_URL}${normalizedPath}`)

  if (authToken) {
    url.searchParams.set('auth', authToken)
  }

  return url.toString()
}

export const httpClient = {
  async request({ method = 'GET', path = '', body = null, authToken = '' }) {
    const response = await fetch(buildUrl(path, authToken), {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : null
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    return response.json()
  }
}
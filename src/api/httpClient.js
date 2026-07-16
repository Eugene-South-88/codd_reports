const FIREBASE_BASE_URL = 'https://coddreposts-default-rtdb.europe-west1.firebasedatabase.app'

export const httpClient = {
  async request({ method = 'GET', path = '', body = null }) {
    const response = await fetch(`${FIREBASE_BASE_URL}${path}`, {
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

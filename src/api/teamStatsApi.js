import { httpClient } from './httpClient.js'

const RESOURCE_PATH = '/team-stats.json'

export const teamStatsApi = {
  save(payload) {
    return httpClient.request({
      method: 'POST',
      path: RESOURCE_PATH,
      body: payload
    })
  }
}

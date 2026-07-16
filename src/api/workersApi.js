import { httpClient } from './httpClient'

const RESOURCE_PATH = '/electricians.json'

export const workersApi = {
    async getAll() {
        const data = await httpClient.request({
            method: 'GET',
            path: RESOURCE_PATH
        })

        console.log('RAW FIREBASE DATA:', data)

        if (!data) {
            return []
        }

        const options = Object.entries(data).map(([id, item]) => ({
            label: item.surname,
            value: item.surname
        }))

        console.log('QSELECT OPTIONS:', options)

        return options
    }
}
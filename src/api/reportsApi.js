import {
    get,
    orderByChild,
    query,
    ref,
    startAt,
    endAt
} from 'firebase/database'
import { db } from '../firebase'

export const reportsApi = {
    async getByDateRange(dateFrom, dateTo) {
        const reportsRef = ref(db, 'reports')
        const reportsQuery = query(
            reportsRef,
            orderByChild('dateKey'),
            startAt(dateFrom),
            endAt(dateTo)
        )

        const snapshot = await get(reportsQuery)

        if (!snapshot.exists()) {
            return []
        }

        const raw = snapshot.val()

        return Object.entries(raw).map(([id, value]) => ({
            id,
            ...value
        }))
    }
}
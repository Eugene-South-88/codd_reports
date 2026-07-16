import { computed, onMounted, reactive } from 'vue'
import { useAuth } from './useAuth'
import { Notify, date as quasarDate } from 'quasar'

import { teamStatsApi } from '../api/teamStatsApi.js'
import { workersApi } from '../api/workersApi.js'

function getTodayDate() {
  return quasarDate.formatDate(Date.now(), 'DD.MM.YYYY')
}

export function useTeamForm() {
  const { isAuthenticated } = useAuth()
  const form = reactive({
    date: getTodayDate(),
    workers: ['', '', '', ''],
    inspected: 0,
    restored: 0
  })

  const state = reactive({
    isSaving: false,
    isLoadingWorkers: false,
    workerOptions: []
  })

  const completionRate = computed(() => {
    if (form.inspected <= 0) {
      return 0
    }

    const normalized = Math.min((form.restored / form.inspected) * 100, 100)
    return Number(normalized.toFixed(1))
  })

  const selectedWorkers = computed(() => form.workers.filter(Boolean))

  function getOptionsFor(index) {
    const currentValue = form.workers[index]

    return state.workerOptions.filter((option) => {
      if (option.value === currentValue) {
        return true
      }

      return !selectedWorkers.value.includes(option.value)
    })
  }

  async function loadWorkers() {
    state.isLoadingWorkers = true

    async function loadWorkers() {
      if (!isAuthenticated.value) {
        state.workerOptions = []
        return
      }

      state.isLoadingWorkers = true

      try {
        state.workerOptions = await workersApi.getAll()
      } catch (error) {
        Notify.create({
          type: 'negative',
          message: 'Не удалось загрузить список электромонтеров'
        })
        console.error(error)
      } finally {
        state.isLoadingWorkers = false
      }
    }

    try {
      state.workerOptions = await workersApi.getAll()
    } catch (error) {
      Notify.create({
        type: 'negative',
        message: 'Не удалось загрузить список электромонтеров'
      })
      console.error(error)
    } finally {
      state.isLoadingWorkers = false
    }
  }

  async function submit() {
    const filledWorkers = form.workers.filter(Boolean)

    if (filledWorkers.length === 0) {
      Notify.create({
        type: 'warning',
        message: 'Выберите хотя бы одного электромонтера'
      })
      return
    }

    state.isSaving = true

    if (!isAuthenticated.value) {
      Notify.create({
        type: 'warning',
        message: 'Для отправки отчета необходимо войти'
      })
      return
    }

    try {
      await teamStatsApi.save({
        date: form.date,
        workers: filledWorkers,
        inspected: Number(form.inspected),
        restored: Number(form.restored),
        completionRate: completionRate.value
      })

      Notify.create({
        type: 'positive',
        message: 'Данные успешно сохранены'
      })
    } catch (error) {
      Notify.create({
        type: 'negative',
        message: 'Ошибка сохранения. Проверьте Firebase rules и API.'
      })
      console.error(error)
    } finally {
      state.isSaving = false
    }
  }

  function increment(field) {
    form[field] += 1
  }

  function decrement(field) {
    if (form[field] > 0) {
      form[field] -= 1
    }
  }

  onMounted(loadWorkers)

  return {
    form,
    state,
    completionRate,
    submit,
    increment,
    decrement,
    getOptionsFor
  }
}

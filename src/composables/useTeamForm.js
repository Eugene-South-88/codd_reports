import { computed, onMounted, reactive, watch } from 'vue'
import { useAuth } from './useAuth'
import { Notify, date as quasarDate } from 'quasar'

import { teamStatsApi } from '../api/teamStatsApi.js'
import { workersApi } from '../api/workersApi.js'

function getTodayDate() {
  return quasarDate.formatDate(Date.now(), 'DD.MM.YYYY')
}

function isWorkerSelected(worker) {
  return Boolean(worker && worker.value && worker.label)
}

function buildWorkerPayload(worker) {
  return {
    id: worker.value,
    value: worker.label
  }
}

function createEmptyWorkers() {
  return [null, null, null, null]
}

export function useTeamForm() {
  const { isAuthenticated } = useAuth()

  const form = reactive({
    date: getTodayDate(),
    workers: createEmptyWorkers(),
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

  const selectedWorkerIds = computed(() =>
      form.workers
          .filter(isWorkerSelected)
          .map((worker) => worker.value)
  )

  function resetWorkersSelection() {
    form.workers = createEmptyWorkers()
  }

  function getOptionsFor(index) {
    const currentWorker = form.workers[index]
    const currentWorkerId = currentWorker?.value ?? null

    return state.workerOptions.filter((option) => {
      if (option.value === currentWorkerId) {
        return true
      }

      return !selectedWorkerIds.value.includes(option.value)
    })
  }

  async function loadWorkers() {
    if (!isAuthenticated.value) {
      state.workerOptions = []
      resetWorkersSelection()
      return
    }

    state.isLoadingWorkers = true

    try {
      state.workerOptions = await workersApi.getAll()
    } catch (error) {
      state.workerOptions = []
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
    if (!isAuthenticated.value) {
      Notify.create({
        type: 'warning',
        message: 'Для отправки отчета необходимо войти'
      })
      return
    }

    const filledWorkers = form.workers.filter(isWorkerSelected)

    if (filledWorkers.length === 0) {
      Notify.create({
        type: 'warning',
        message: 'Выберите хотя бы одного электромонтера'
      })
      return
    }

    state.isSaving = true

    try {
      await teamStatsApi.save({
        date: form.date,
        workers: filledWorkers.map(buildWorkerPayload),
        inspected: Number(form.inspected),
        restored: Number(form.restored),
        // completionRate: completionRate.value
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

  watch(isAuthenticated, async (value) => {
    if (value) {
      await loadWorkers()
      return
    }

    state.workerOptions = []
    resetWorkersSelection()
  })

  onMounted(async () => {
    if (isAuthenticated.value) {
      await loadWorkers()
    }
  })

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
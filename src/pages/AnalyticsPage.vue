<template>
  <section class="analytics-page">
    <h1>Аналитика отчетов</h1>

    <form class="filters" @submit.prevent="loadReports">
      <label>
        Дата от
        <input v-model="filters.dateFrom" type="date" required />
      </label>

      <label>
        Дата до
        <input v-model="filters.dateTo" type="date" required />
      </label>

      <label>
        Фамилия
        <input
            v-model.trim="filters.workerSurname"
            type="text"
            placeholder="Например: Иванов"
        />
      </label>

      <div class="actions">
        <button type="submit" :disabled="state.loading">
          {{ state.loading ? 'Загрузка...' : 'Применить' }}
        </button>

        <button
            type="button"
            :disabled="filteredReports.length === 0"
            @click="handleExport"
        >
          Выгрузить Excel
        </button>
      </div>
    </form>

    <table v-if="filteredReports.length" class="reports-table">
      <thead>
      <tr>
        <th>Дата</th>
        <th>Сотрудники</th>
        <th>Обследовано</th>
        <th>Восстановлено</th>
<!--        <th>Процент</th>-->
      </tr>
      </thead>

      <tbody>
      <tr v-for="report in filteredReports" :key="report.id">
        <td>{{ report.date }}</td>
        <td>{{ formatWorkers(report.workers) }}</td>
        <td>{{ report.inspected }}</td>
        <td>{{ report.restored }}</td>
<!--        <td>{{ report.completionRate }}</td>-->
      </tr>
      </tbody>
    </table>

    <p v-else>Нет данных по выбранным фильтрам.</p>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { reportsApi } from '../api/reportsApi'
import { exportReportsToExcel } from '../utils/exportExcel'

const reports = ref([])

const filters = reactive({
  dateFrom: '',
  dateTo: '',
  workerSurname: ''
})

const state = reactive({
  loading: false
})

function formatWorkers(workers = {}) {
  return Object.values(workers)
      .map((worker) => worker.value)
      .join(', ')
}

const filteredReports = computed(() => {
  const surname = filters.workerSurname.trim().toLowerCase()
  if (!surname) return reports.value

  return reports.value.filter((report) =>
      Object.values(report.workers || {}).some((worker) =>
          String(worker.value).toLowerCase().includes(surname)
      )
  )
})

async function loadReports() {
  state.loading = true

  try {
    reports.value = await reportsApi.getByDateRange(
        filters.dateFrom,
        filters.dateTo
    )
  } catch (error) {
    console.error('[Analytics] loadReports error:', error)
    reports.value = []
  } finally {
    state.loading = false
  }
}

function handleExport() {
  exportReportsToExcel(filteredReports.value, 'analytics-reports.xlsx')
}
</script>

<style scoped>
.analytics-page {
  padding: 24px;
}

.filters {
  display: grid;
  gap: 16px;
  margin-bottom: 24px;
  max-width: 720px;
}

.actions {
  display: flex;
  gap: 12px;
}

.reports-table {
  width: 100%;
  border-collapse: collapse;
}

.reports-table th,
.reports-table td {
  border: 1px solid #333;
  padding: 10px;
  text-align: left;
}
</style>
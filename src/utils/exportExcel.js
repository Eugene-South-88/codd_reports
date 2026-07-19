import * as XLSX from 'xlsx'

function getAutoWidth(rows) {
    if (!rows.length) return []

    const headers = Object.keys(rows[0])

    return headers.map((header) => {
        const maxLength = Math.max(
            header.length,
            ...rows.map((row) => String(row[header] ?? '').length)
        )

        return { wch: maxLength + 2 }
    })
}

export function exportReportsToExcel(reports, fileName = 'reports.xlsx') {
    const rows = reports.map((report) => ({
        Дата: report.date,
        Сотрудники: Object.values(report.workers || {})
            .map((worker) => worker.value)
            .join(', '),
        Обследовано: report.inspected,
        Восстановлено: report.restored,
        Процент: report.completionRate
    }))

    const worksheet = XLSX.utils.json_to_sheet(rows)
    worksheet['!cols'] = getAutoWidth(rows)

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Отчеты')
    XLSX.writeFile(workbook, fileName)
}
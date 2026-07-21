import { createApp } from 'vue'
import {
    Quasar,
    Notify,
    QIcon,
    QDate,
    QPopupProxy,
    QSelect,
    QDialog,
    QCard,
    QCardSection,
    QCardActions,
    QSpace,
    QLayout,
    QHeader,
    QToolbar,
    QPageContainer,
    QPage,
    QForm,
    QInput,
    QBtn,
    QBadge,
    QItem,
    QItemSection
} from 'quasar'

import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'


import App from './App.vue'
import router from './router'
import './css/app.scss'

const app = createApp(App)

app.use(router)

app.use(Quasar, {
    plugins: { Notify },
    components: {
        QIcon,
        QDate,
        QPopupProxy,
        QSelect,
        QDialog,
        QCard,
        QCardSection,
        QCardActions,
        QSpace,
        QLayout,
        QHeader,
        QToolbar,
        QPageContainer,
        QPage,
        QForm,
        QInput,
        QBtn,
        QBadge,
        QItem,
        QItemSection
    }
})

app.mount('#app')
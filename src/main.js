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
    QSpace
} from 'quasar'
import {
    QLayout,
    QHeader,
    QToolbar,
    QPageContainer,
    QPage,
    QForm,
    QInput,
    QBtn,
    QBadge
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
        QLayout,
        QHeader,
        QToolbar,
        QPageContainer,
        QPage,
        QForm,
        QInput,
        QBtn,
        QBadge,
        QDate,
        QPopupProxy,
        QIcon,
        QSelect,
        QDialog,
        QCard,
        QCardSection,
        QCardActions,
        QSpace
    }
})

app.mount('#app')
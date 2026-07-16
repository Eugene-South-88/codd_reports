import { configure } from 'quasar/wrappers'

export default configure(() => ({
    eslint: {
        warnings: true,
        errors: true
    },
    boot: [],
    css: ['app.scss'],
    extras: ['material-icons'],
    build: {
        target: {
            browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
            node: 'node20'
        },
        vueRouterMode: 'hash'
    },
    devServer: {
        open: false
    },
    framework: {
        config: {
            dark: true
        },
        plugins: ['Notify']
    },
    animations: 'all',
    sourceFiles: {
        router: 'src/router/index.js'
    }
}))import { configure } from 'quasar/wrappers'

export default configure(() => ({
    eslint: {
        warnings: true,
        errors: true
    },
    boot: [],
    css: ['app.scss'],
    extras: ['material-icons'],
    build: {
        target: {
            browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
            node: 'node20'
        },
        vueRouterMode: 'hash'
    },
    devServer: {
        open: false
    },
    framework: {
        config: {
            dark: true
        },
        plugins: ['Notify']
    },
    animations: 'all',
    sourceFiles: {
        router: 'src/router/index.js'
    }
}))
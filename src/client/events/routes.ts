import { authGuard, defineListener } from '@sidekick-coder/zenith-kit/client'
import type { DefineComponent } from 'vue'

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        files: import.meta.glob<DefineComponent>('../pages/**/*.vue'),
        strip: ['pages'],
        prefix: '/authorization',
        layout: 'admin',
        guards: [authGuard],
    })
})

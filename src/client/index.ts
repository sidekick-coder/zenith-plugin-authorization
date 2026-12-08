// import { authGuard, emmitter } from '@sidekick-coder/zenith-kit/client'
// import type { DefineComponent } from 'vue'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'

export default definePlugin(async () => {
    // emmitter.on("router:registered", ({ router }) => router.addSource({
    //     files: import.meta.glob<DefineComponent>('./pages/**/*.vue'),
    //     strip: ['pages'],
    //     prefix: `/my-prefix`,
    //     guards: [authGuard]
    // }))
    //
    // emmitter.on("menu:registered", ({ menu }) => menu.add({
    //     label: 'Starter',
    //     icon: 'lucide:box',
    //     group: $t('Plugins'),
    //     layout: 'admin',
    //     to: `/my-prefix`,
    // }))
})


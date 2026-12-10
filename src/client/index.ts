import { emmitter } from '@sidekick-coder/zenith-kit/client'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'authorization',
        files: import.meta.glob('./events/*.ts'),
    })
})


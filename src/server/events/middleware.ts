import { defineListener } from '@sidekick-coder/zenith-kit/server'
import { lazy } from '@sidekick-coder/zenith-kit/shared'

export default defineListener('services:registered', async ({ services }) => {
    services.middlewares.register('authorize', lazy(() => import('#server/middlewares/authorize.ts')))
})

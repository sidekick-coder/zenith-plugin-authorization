import { defineListener } from '@sidekick-coder/zenith-kit/server'
import authorization from '#server/facades/authorization.ts'

export default defineListener('services:registered', async ({ services }) => {

    services.middlewares.register('authorize', async (ctx, action, subject, resource) => {
        const identity = await authorization.http.resolve(ctx)

        const ability = await authorization.create(identity)

        ability.authorize(action, subject, resource)
    })

})

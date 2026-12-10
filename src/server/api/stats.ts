import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import authorization from '#server/facades/authorization.ts'

export default defineHandler(async context => {
    const identity = await authorization.http.resolve(context)
    const ability = await authorization.create(identity)

    return {
        identity,
        rules: ability.list(),
    }
})

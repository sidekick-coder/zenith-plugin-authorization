import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import authorization from '#server/facades/authorization.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authorize', {
        action: 'access',
        subject: 'AuthorizationPlayground',
    })

    const payload = validator.validate(body, v => v.object({
        identity_type: v.string(),
        identity_id: v.string(),
        action: v.string(),
        subject: v.string(),
        conditions: v.optional(v.record(v.string(), v.any()))
    }))


    const identity = {
        id: payload.identity_id,
        resolver: 'playground',
        type: payload.identity_type
    }

    const ability = await authorization.create(identity)

    const isAuthorized = ability.can(payload.action, payload.subject, payload.conditions)
    
    return {
        identity,
        authorized: isAuthorized
    }
})

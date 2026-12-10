import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'
import authorization from '#server/facades/authorization.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authorize', {
        action: 'update',
        subject: 'AuthorizationConfig',
    })

    const payload = validator.validate(body, configSchema)

    config.set('authorization.enabled', payload.enabled)
    config.set('authorization.debug', payload.debug)

    authorization.setConfig(payload)

    return config.get('authorization', {})
})

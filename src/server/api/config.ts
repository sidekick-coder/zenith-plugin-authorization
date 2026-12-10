import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'

export default defineHandler(async ({ middleware }) => {
    await middleware('authorize', {
        action: 'read',
        subject: 'AuthorizationConfig',
    })

    const values = config.get('authorization', {})

    return validator.validate(values, configSchema)
})

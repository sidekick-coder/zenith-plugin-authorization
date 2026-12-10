import { config, container, defineListener, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import AuthorizationService from '#server/services/AuthorizationService.ts'
import type { ConfigSchemaInput } from '#shared/schemas/configSchema.ts'

export default defineListener('plugins:loaded', async () => {
    const authorization = new AuthorizationService({
        debug: config.getOne(['authorization.debug', 'app.debug'], false),
        config: config.get<ConfigSchemaInput>('authorization', {}),
        logger: logger.child({ label: 'authorization' }),
    })

    container.set(AuthorizationService, authorization)

    await emmitter.emitAndWait('authorization:registered', { authorization })
})

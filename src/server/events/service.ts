import { defineListener } from '@sidekick-coder/zenith-kit/server'
import { container, emmitter } from '@sidekick-coder/zenith-kit/server'
import AuthorizationService from '#server/services/AuthorizationService.ts'

export default defineListener('plugins:loaded', async () => {
    const authorization = new AuthorizationService()

    container.set(AuthorizationService, authorization)

    await emmitter.emitAndWait('authorization:registered', { authorization })
})

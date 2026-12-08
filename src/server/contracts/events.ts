import type AuthorizationService from '#server/services/AuthorizationService.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract {
        'authorization:registered': {
            authorization: AuthorizationService
        }
    }
}

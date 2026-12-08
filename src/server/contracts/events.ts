import type AuthorizationService from '#server/services/AuthorizationService.ts'

export interface AuthorizationEvents {
    'authorization:registered': {
        authorization: AuthorizationService
    }
}


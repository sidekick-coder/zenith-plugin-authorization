import type { OmitFirst } from '@sidekick-coder/zenith-kit/shared'
import type authorize from '#server/middlewares/authorize.ts'

export interface AuthorizationMiddlewares {
    authorize: OmitFirst<typeof authorize>
}

import type { AuthorizationEvents } from './contracts/events.ts'
import type { AuthorizationMiddlewares } from './expose.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends AuthorizationEvents { }
    interface MiddlewareContract extends AuthorizationMiddlewares { }
}

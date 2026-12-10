import type { AuthorizationEvents } from './contracts/events.ts'
import type { AuthorizationMiddlewares } from './expose.ts'
import type { Tables } from './contracts/database.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends AuthorizationEvents { }
    interface MiddlewareContract extends AuthorizationMiddlewares { }
    interface DatabaseContract extends Tables { }
}

import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import type { IdentitySchema } from '#shared/schemas/identity.ts'

export interface HttpHandlerPayload {
    context: HttpContext
}

export interface HttpResolver {
    id: string
    handler(payload: HttpHandlerPayload): Promise<Omit<IdentitySchema, 'resolver'> | null | undefined>
}

export default class HttpService {
    public handlers: Map<string, HttpResolver>

    constructor() {
        this.handlers = new Map()
    }

    public addResolver(handler: HttpResolver) {
        this.handlers.set(handler.id, handler)
    }

    public async resolve(context: HttpContext) {
        for (const handler of this.handlers.values()) {
            const identity = await handler.handler({ context })

            if (identity) {
                return {
                    ...identity,
                    resolver: handler.id
                }
            }
        }

        return {
            id: 'anonymous',
            type: 'anonymous',
            resolver: 'anonymous',
        }
    }
}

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

    public addResolver(handler: HttpResolver) {
        this.handlers.set(handler.id, handler)
    }
}

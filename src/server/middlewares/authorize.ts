import { defineHandlerMiddleware } from '@sidekick-coder/zenith-kit/server'
import { authorization } from '#server/expose.ts'

interface AuthorizePayload { 
    action: string
    subject: string
    resource?: Record<string, any>
}

export default defineHandlerMiddleware(async (ctx, payload: AuthorizePayload) => {
    const identity = await authorization.http.resolve(ctx)

    await authorization.authorize(identity, payload.action, payload.subject, payload.resource)
})

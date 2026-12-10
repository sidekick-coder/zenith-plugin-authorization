import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('authorization:registered', async ({ authorization }) => {

    authorization.ability.addBuilder({
        id: 'database',
        handler: async ({ identity, allow, forbit }) => {
            // load identity permission from database

            // allow('read', identity.type, { id: identity.id })
            allow('read', identity.type, { id: identity.id })
            forbit('delete', identity.type, { id: identity.id })
        }
    })

    // identity handlers are used to resolve the identity from the context
    authorization.http.addResolver({
        id: 'user',
        handler: async ({ context }) => {
            if (!context.user) {
                return
            }

            return {
                id: context.user.id,
                type: 'user',
                attributes: context.user,
            }
        }
    })
})

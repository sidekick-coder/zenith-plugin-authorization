import { defineListener, repositories } from '@sidekick-coder/zenith-kit/server'

export default defineListener('authorization:registered', async ({ authorization }) => {

    authorization.ability.addBuilder({
        id: 'database',
        handler: async ({ identity, allow }) => {
            const permissions = await repositories.permissions.findMany({ identity: `${identity.type}:${identity.id}` })

            for (const permission of permissions) {
                allow(permission.action, permission.subject, permission.conditions)
            }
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

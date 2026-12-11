import { defineListener, repositories } from '@sidekick-coder/zenith-kit/server'
import type { AbilityBuilder } from '#shared/entities/Ability.ts'
import type { GroupSchema } from '#shared/expose.ts'

export default defineListener('authorization:registered', async ({ authorization }) => {

    authorization.ability.addBuilder({
        id: 'database.permissions',
        handler: async ({ identity, allow }) => {
            const permissions = await repositories.permissions.findMany({ identity: `${identity.type}:${identity.id}` })

            for (const permission of permissions) {
                allow(permission.action, permission.subject, permission.conditions)
            }
        }
    })

    function group(group: GroupSchema): AbilityBuilder {
        return {
            id: `database.groups.${group.id}`,
            handler: async ({ identity, allow }) => {
                const gi = await repositories.groupIdentities.findOne({
                    identity: `${identity.type}:${identity.id}`,
                    group_id: group.id,
                })

                if (!gi) {
                    return
                }

                const permissions = await repositories.permissions.findMany({ identity: `group:${group.id}`, })

                console.log({
                    identity,
                    permissions,
                })

                for (const permission of permissions) {
                    allow(permission.action, permission.subject, permission.conditions)
                }
            }
        }
    }

    // groups permissions
    authorization.ability.addBuilderProvider('groups', async () => {
        const groups = await repositories.groups.findMany()

        return groups.map(g => group(g))
    })

})

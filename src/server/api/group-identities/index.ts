import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ middleware, query: routeQuery }) => {
    await middleware('authorize', {
        action: 'list',
        subject: 'GroupIdentity',
    })

    const payload = validator.validate(routeQuery, v => v.intersect([
        v.extras.pagination(),
        v.object({
            group_id: v.optional(v.extras.array(v.extras.number()), []),
            identity: v.optional(v.extras.array(v.string()), []),
        }),
    ]))

    return repositories.groupIdentities.paginate(payload)
})

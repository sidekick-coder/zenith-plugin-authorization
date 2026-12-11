import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ middleware, query: routeQuery }) => {
    await middleware('authorize', {
        action: 'list',
        subject: 'Permission',
    })

    const payload = validator.validate(routeQuery, v => v.intersect([
        v.extras.pagination(),
        v.object({
            identity: v.optional(v.extras.array(v.string()), []),
            type: v.optional(v.extras.array(v.string()), []),
            action: v.optional(v.extras.array(v.string()), []),
            subject: v.optional(v.extras.array(v.string()), []),
        }),
    ]))

    return repositories.permissions.paginate(payload)
})

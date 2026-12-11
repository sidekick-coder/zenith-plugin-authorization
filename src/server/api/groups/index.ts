import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ middleware, query: routeQuery }) => {
    await middleware('authorize', {
        action: 'list',
        subject: 'Group',
    })

    const payload = validator.validate(routeQuery, v => v.intersect([
        v.extras.pagination(),
        v.object({ name: v.optional(v.extras.array(v.string()), []), }),
    ]))

    return repositories.groups.paginate(payload)
})

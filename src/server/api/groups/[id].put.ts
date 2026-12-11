import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { groupSchema } from '#shared/schemas/group.ts'

export default defineHandler(async ({ body, middleware, params }) => {
    await middleware('authorize', {
        action: 'update',
        subject: 'Group',
    })

    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, groupSchema.update)

    await repositories.groups.updateById(id, payload)

    return repositories.groups.findByIdOrFail(id)
})

import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { groupSchema } from '#shared/schemas/group.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authorize', {
        action: 'create',
        subject: 'Group',
    })

    const payload = validator.validate(body, groupSchema.create)

    return repositories.groups.create(payload)
})

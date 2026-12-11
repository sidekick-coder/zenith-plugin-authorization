import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ middleware, params }) => {
    await middleware('authorize', {
        action: 'delete',
        subject: 'Group',
    })

    const id = validator.validate(params.id, v => v.extras.number())

    await repositories.groups.softDeleteById(id)

    return { success: true }
})

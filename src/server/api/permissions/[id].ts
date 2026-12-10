import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'

export default defineHandler(async ({ middleware, params }) => {
    await middleware('authorize', {
        action: 'read',
        subject: 'Permission',
    })

    const id = validator.validate(params.id, v => v.extras.number())

    return repositories.permissions.findByIdOrFail(id)
})

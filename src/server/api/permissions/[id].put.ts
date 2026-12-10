import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { permissionSchema } from '#shared/schemas/permission.ts'

export default defineHandler(async ({ body, middleware, params }) => {
    await middleware('authorize', {
        action: 'update',
        subject: 'Permission',
    })

    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, permissionSchema.update)

    await repositories.permissions.updateById(id, payload)

    return repositories.permissions.findByIdOrFail(id)
})

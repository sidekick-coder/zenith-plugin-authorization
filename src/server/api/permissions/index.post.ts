import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { permissionSchema } from '#shared/schemas/permission.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authorize', {
        action: 'create',
        subject: 'Permission',
    })

    const payload = validator.validate(body, permissionSchema.create)

    return repositories.permissions.create(payload)
})

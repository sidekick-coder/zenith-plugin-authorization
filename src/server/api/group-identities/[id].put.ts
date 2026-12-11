import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { groupIdentitySchema } from '#shared/schemas/groupIdentity.ts'

export default defineHandler(async ({ body, middleware, params }) => {
    await middleware('authorize', {
        action: 'update',
        subject: 'GroupIdentity',
    })

    const id = validator.validate(params.id, v => v.extras.number())
    const payload = validator.validate(body, groupIdentitySchema.update)

    await repositories.groupIdentities.updateById(id, payload)

    return repositories.groupIdentities.findByIdOrFail(id)
})

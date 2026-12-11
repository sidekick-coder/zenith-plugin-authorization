import { defineHandler, repositories } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { groupIdentitySchema } from '#shared/schemas/groupIdentity.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authorize', {
        action: 'create',
        subject: 'GroupIdentity',
    })

    const payload = validator.validate(body, groupIdentitySchema.create)

    return repositories.groupIdentities.create(payload)
})

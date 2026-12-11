import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface GroupIdentitySchema extends ValidatorOutput<typeof groupIdentitySchema> { }
export interface GroupIdentitySchemaInput extends ValidatorInput<typeof groupIdentitySchema> { }

export function groupIdentitySchema() {
    return validator.create(v => v.object({
        id: v.number(),
        group_id: v.number(),
        identity: v.string(),
    }))
}

groupIdentitySchema.create = validator.create(v => v.object({
    group_id: v.number(),
    identity: v.string(),
}))

groupIdentitySchema.update = validator.create(v => v.partial(groupIdentitySchema.create))

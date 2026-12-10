import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface IdentitySchema extends ValidatorOutput<typeof identifySchema> {}

export function identifySchema(){
    return validator.create(v => v.object({
        id: v.string(),
        type: v.string(),
        resolver: v.optional(v.string()),
        attributes: v.optional(v.record(v.string(), v.any())),
    }))
}

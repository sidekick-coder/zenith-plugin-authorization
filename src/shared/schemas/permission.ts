import { validator  } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface Permission extends ValidatorOutput<typeof permissionSchema> {}

export function permissionSchema(){
    return validator.create(v => v.object({
        action: v.string(),
        subject: v.string(),
        conditions: v.optional(v.record(v.string(), v.any())),
    }))
}

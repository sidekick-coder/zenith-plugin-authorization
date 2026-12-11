import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface PermissionSchema extends ValidatorOutput<typeof permissionSchema> { }
export interface PermissionSchemaInput extends ValidatorInput<typeof permissionSchema> { }

export function permissionSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        identity: v.optional(v.string()),
        action: v.string(),
        subject: v.string(),
        conditions: v.optional(v.record(v.string(), v.any())),
        description: v.optional(v.string()),
        created_at: v.string(),
        updated_at: v.string(),
        deleted_at: v.optional(v.string()),
    }))
}

permissionSchema.create = validator.create(v => v.object({
    identity: v.string(),
    action: v.string(),
    subject: v.string(),
    conditions: v.nullish(v.record(v.string(), v.any()), {}),
    description: v.nullish(v.string()),
}))

permissionSchema.update = validator.create(v => v.partial(permissionSchema.create))

import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface GroupSchema extends ValidatorOutput<typeof groupSchema> { }
export interface GroupSchemaInput extends ValidatorInput<typeof groupSchema> { }

export function groupSchema() {
    return validator.create(v => v.object({
        id: v.number(),
        name: v.string(),
        description: v.nullish(v.string()),
        created_at: v.string(),
        updated_at: v.string(),
        deleted_at: v.nullish(v.union([v.string(),v.date()])),
    }))
}

groupSchema.create = validator.create(v => v.object({
    name: v.string(),
    description: v.nullish(v.string()),
}))

groupSchema.update = validator.create(v => v.partial(groupSchema.create))

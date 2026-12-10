import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface ConfigSchema extends ValidatorOutput<typeof configSchema> { }
export interface ConfigSchemaInput extends ValidatorInput<typeof configSchema> { }

export function configSchema() {
    return validator.create(v => v.object({
        enabled: v.optional(v.boolean(), false),
        debug: v.optional(v.boolean(), false),
    }))
}

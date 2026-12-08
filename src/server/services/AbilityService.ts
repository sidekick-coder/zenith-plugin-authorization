import type Ability from '#shared/entities/Ability.ts'
import type { AbilityBuilder } from '#shared/entities/Ability.ts'

export default class AbilityService {
    public builders: Map<string, AbilityBuilder>

    constructor() {
        this.builders = new Map()
    }

    public addBuilder(builder: AbilityBuilder) {
        this.builders.set(builder.id, builder)
    }

    public async apply(ability: Ability) {
        await ability.load(Array.from(this.builders.values()))

        return ability
    }
}

import type { AbilityRule } from '#shared/entities/Ability.ts'
import type Ability from '#shared/entities/Ability.ts'
import type { IdentitySchema } from '#shared/schemas/identity.ts'

export interface AbilityRuleFunction<S = string, A = string, C extends Record<string, any> = Record<string, any>> {
    (action: A, subject: S, conditions?: C): void
}

export interface AbilityBuilderPayload {
    identity: IdentitySchema
    allow: AbilityRuleFunction
    forbit: AbilityRuleFunction
}

export interface AbilityBuilder {
    id: string
    type?: IdentitySchema['type']
    handler(payload: AbilityBuilderPayload): Promise<any> | any
}

export interface ListOptions {
    type?: IdentitySchema['type']
    source?: string
}

export default class AbilityService {
    public builders: Map<string, AbilityBuilder>
    public builderProviders: Map<string, () => Promise<AbilityBuilder[]> | AbilityBuilder[]>

    constructor() {
        this.builders = new Map()
        this.builderProviders = new Map()
    }

    public addBuilder(builder: AbilityBuilder) {
        this.builders.set(builder.id, builder)
    }

    public addBuilderProvider(id: string, provider: () => Promise<AbilityBuilder[]> | AbilityBuilder[]) {
        this.builderProviders.set(id, provider)
    }

    public async apply(ability: Ability, builder: AbilityBuilder) {
        const rules: AbilityRule[] = []

        const allow = (action: string, subject: string, conditions?: Record<string, any>) => {
            rules.push({
                source: builder.id,
                action,
                subject,
                conditions,
            })
        }

        const forbit = (action: string, subject: string, conditions?: Record<string, any>) => {
            rules.push({
                source: builder.id,
                action,
                inverted: true,
                subject,
                conditions,
            })
        }

        await builder.handler({
            identity: ability.identity,
            allow,
            forbit
        })

        ability.addRule(...rules)
    }

    public async list(payload?: ListOptions) {
        let builders = Array.from(this.builders.values())

        for (const provider of this.builderProviders.values()) {
            builders.push(...(await provider()))
        }

        if (payload?.type) {
            builders = builders.filter(b => !b.type || b.type === payload.type)
        }

        if (payload?.source) {
            builders = builders.filter(b => b.id === payload.source)
        }

        return builders
    }

    public async load(ability: Ability) {
        const builders = await this.list({ type: ability.identity.type })

        for (const builder of builders) {
            await this.apply(ability, builder)
        }

        return ability
    }
}

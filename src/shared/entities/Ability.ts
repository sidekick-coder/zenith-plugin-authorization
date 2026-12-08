import { defineAbility, Ability as CaslAbility  } from '@casl/ability'
import type { IdentitySchema } from '#shared/schemas/identity.ts'

export interface AbilityRuleFunction<S = string, A = string, C extends Record<string, any> = Record<string, any>> {
    (action: A, subject: S, conditions?: C): void
}

export interface AbilityBuilderPayload {
    identity: IdentitySchema
    allow: AbilityRuleFunction
    forbit: AbilityRuleFunction
}

export interface AbilityRule {
    action: string
    subject: string
    inverted?: boolean
    conditions?: Record<string, any>
    source: string
}

export interface AbilityBuilder {
    id: string
    handler(payload: AbilityBuilderPayload): Promise<any> | any
}

export default class Ability {
    public ability: CaslAbility
    public identity: IdentitySchema
    public rules: AbilityRule[]

    constructor() {
        this.rules = []
    }

    public async load(payload: AbilityBuilder | AbilityBuilder[]) {
        const builders = Array.isArray(payload) ? payload : [payload]
        const rules: AbilityRule[] = []

        const ability = await defineAbility(async (can, cannot) => {
            for (const builder of builders) {
                const allow = (action: string, subject: string, conditions?: Record<string, any>) => {
                    rules.push({
                        source: builder.id,
                        action,
                        subject,
                        conditions,
                    })

                    can(action, subject, conditions)
                }

                const forbit = (action: string, subject: string, conditions?: Record<string, any>) => {
                    rules.push({
                        source: builder.id,
                        action,
                        inverted: true,
                        subject,
                        conditions,
                    })

                    cannot(action, subject, conditions)
                }

                await builder.handler({
                    identity: this.identity,
                    allow,
                    forbit,
                })

            }
        })

        this.rules = rules
        this.ability = ability
    }

    public list() {
        return this.rules
    }

}

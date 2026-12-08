import { defineAbility, Ability as CaslAbility, subject as createSubject  } from '@casl/ability'
import type { IdentitySchema } from '@sidekick-coder/zenith-plugin-authorization/shared'
import Forbidden from '#shared/exceptions/Forbidden.ts'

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

        const ability = defineAbility(() => {})

        this.ability = ability
    }

    public list() {
        return this.rules
    }

    public refresh() {
        this.ability.update(this.rules.map(rule => ({
            action: rule.action,
            subject: rule.subject,
            inverted: rule.inverted,
            conditions: rule.conditions
        })))

        return this.ability
    }

    public clear() {
        this.rules = []

        return this.refresh()
    }

    public update(rules: AbilityRule[]) {
        this.rules = rules

        return this.refresh()
    }

    public async addRule(...rule: AbilityRule[]) {
        this.rules.push(...rule)

        this.refresh()
    }

    public authorize(action: string, subject: any, resource?: Record<string, any>) {
        if (this.cannot(action, subject, resource)) {
            throw new Forbidden(action, subject, resource)
        }
    }

    public can(action: string, subject: any, resource?: Record<string, any>) {

        if (!resource) {
            return this.ability.can(action, subject)
        }

        const subjectWithObject = createSubject(subject, resource)

        return this.ability.can(action, subjectWithObject)
    }

    public cannot(action: string, subject: any, resource?: Record<string, any>) {
        if (!resource) {
            return this.ability.cannot(action, subject)
        }

        const subjectWithObject = createSubject(subject, resource)

        return this.ability.cannot(action, subjectWithObject)
    }

    public subject(subject: string, resource: Record<string, any>) {
        return createSubject(subject, resource)
    }

}

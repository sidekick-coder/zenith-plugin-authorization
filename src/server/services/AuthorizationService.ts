import HttpService from './HttpService.ts'
import AbilityService from './AbilityService.ts'
import Ability from '#shared/entities/Ability.ts'
import type { IdentitySchema } from '#shared/schemas/identity.ts'

export default class AuthorizationService {
    public static __container_key = 'AuthorizationService'
    public http: HttpService
    public ability: AbilityService

    constructor() {
        this.http = new HttpService()
        this.ability = new AbilityService()
    }

    public async create(identity: IdentitySchema) {
        const ability = new Ability()

        ability.identity = identity

        await this.ability.load(ability)

        return ability
    }

    public async authorize(identity: IdentitySchema, action: string, subject: string, resource?: Record<string, any>) {
        const ability = await this.create(identity)

        return ability.can(action, subject)
    }
}

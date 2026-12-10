import { LoggerService, validator } from '@sidekick-coder/zenith-kit/shared'
import AbilityService from './AbilityService.ts'
import HttpService from './HttpService.ts'
import Ability from '#shared/entities/Ability.ts'
import { configSchema } from '#shared/schemas/configSchema.ts'
import type { ConfigSchema, ConfigSchemaInput } from '#shared/schemas/configSchema.ts'
import type { IdentitySchema } from '#shared/schemas/identity.ts'

export interface AuthorizationServiceOptions {
    debug?: boolean
    config?: ConfigSchemaInput
    logger?: LoggerService
    http?: HttpService
    ability?: AbilityService
}

export default class AuthorizationService {
    public static __container_key = 'AuthorizationService'
    public debug: boolean
    public config: ConfigSchema
    public logger: LoggerService
    public http: HttpService
    public ability: AbilityService

    constructor(options: AuthorizationServiceOptions = {}) {
        this.debug = options.debug ?? false
        this.config = validator.validate(options.config ?? {}, configSchema)
        this.logger = options.logger || new LoggerService()
        this.http = options.http || new HttpService()
        this.ability = options.ability || new AbilityService()
    }

    public setConfig(config: ConfigSchemaInput) {
        this.config = validator.validate(config, configSchema)

        if (this.debug) {
            this.logger.debug('config updated', this.config)
        }
    }

    public async create(identity: IdentitySchema) {
        const ability = new Ability()

        ability.identity = identity

        await this.ability.load(ability)

        return ability
    }

    public async authorize(identity: IdentitySchema, action: string, subject: string, resource?: Record<string, any>) {
        if (!this.config.enabled) {
            if (this.debug) {
                this.logger.info('authorization disabled; access allowed', {
                    identity,
                    action,
                    subject,
                })
            }

            return true
        }

        const ability = await this.create(identity)

        ability.authorize(action, subject, resource)

        return true
    }
}

import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { PermissionSchema } from '#shared/schemas/permission.ts'

export interface PermissionQueryOptions {
    identity?: string | string[]
    type?: string | string[]
    action?: string | string[]
    subject?: string | string[]
}

export default class PermissionRepository extends DatabaseRepository2<
    'authorization__permissions',
    'id',
    PermissionQueryOptions,
    PermissionSchema
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: PermissionRepository['db']) {
        super(db, 'authorization__permissions', 'id')
    }

    public serialize(permission: PermissionSchema) {
        return {
            ...permission,
            conditions: typeof permission.conditions === 'string'
                ? JSON.parse(permission.conditions)
                : permission.conditions,
        }
    }

    protected async beforeCreate(data: Partial<PermissionSchema>) {
        return this.serializeConditions(data)
    }

    protected async beforeUpdate(data: Partial<PermissionSchema>) {
        return this.serializeConditions(data)
    }

    private serializeConditions(data: Partial<PermissionSchema>) {
        if (data.conditions && typeof data.conditions !== 'string') {
            data.conditions = JSON.stringify(data.conditions) as any
        }

        return data
    }

    public query(payload: PermissionQueryOptions = {}) {
        let qb = super.query(payload)

        const options = validator.validate(payload, v => v.object({
            identity: v.optional(v.extras.array(v.string()), []),
            type: v.optional(v.extras.array(v.string()), []),
            action: v.optional(v.extras.array(v.string()), []),
            subject: v.optional(v.extras.array(v.string()), []),
        }))

        if (options.identity.length) {
            qb = qb.where('identity', 'in', options.identity)
        }

        if (options.type.length) {
            qb = qb.where(eb => eb.or(options.type.map(type => eb('identity', 'like', `${type}:%`))))
        }

        if (options.action.length) {
            qb = qb.where('action', 'in', options.action)
        }

        if (options.subject.length) {
            qb = qb.where('subject', 'in', options.subject)
        }

        return qb
    }
}

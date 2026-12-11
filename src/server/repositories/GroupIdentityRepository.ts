import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { GroupIdentitySchema } from '#shared/schemas/groupIdentity.ts'

export interface GroupIdentityQueryOptions {
    group_id?: number | number[]
    identity?: string | string[]
}

export default class GroupIdentityRepository extends DatabaseRepository2<
    'authorization__group_identities',
    'id',
    GroupIdentityQueryOptions,
    GroupIdentitySchema
> {
    constructor(db: GroupIdentityRepository['db']) {
        super(db, 'authorization__group_identities', 'id')
    }

    public query(payload: GroupIdentityQueryOptions = {}) {
        let qb = super.query(payload)
        const options = validator.validate(payload, v => v.object({
            group_id: v.optional(v.extras.array(v.number()), []),
            identity: v.optional(v.extras.array(v.string()), []),
        }))

        if (options.group_id.length) {
            qb = qb.where('group_id', 'in', options.group_id)
        }

        if (options.identity.length) {
            qb = qb.where('identity', 'in', options.identity)
        }

        return qb
    }
}

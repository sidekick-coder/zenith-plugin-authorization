import { DatabaseRepository2 } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { GroupSchema } from '#shared/schemas/group.ts'

export interface GroupQueryOptions {
    name?: string | string[]
}

export default class GroupRepository extends DatabaseRepository2<
    'authorization__groups',
    'id',
    GroupQueryOptions,
    GroupSchema
> {
    public autoCreatedAt = true
    public autoUpdatedAt = true

    constructor(db: GroupRepository['db']) {
        super(db, 'authorization__groups', 'id')
    }

    public query(payload: GroupQueryOptions = {}) {
        let qb = super.query(payload)
        const options = validator.validate(payload, v => v.object({ name: v.optional(v.extras.array(v.string()), []), }))

        qb = qb.where('deleted_at', 'is', null)

        if (options.name.length) {
            qb = qb.where('name', 'in', options.name)
        }

        return qb
    }

    public findIdentityGroups(identity: string) {
        return this.findMany({
            apply: qb => qb
                .leftJoin('authorization__group_identities', 'authorization__groups.id', 'authorization__group_identities.group_id')
                .where('authorization__group_identities.identity', '=', identity)
                .where('authorization__groups.deleted_at', 'is', null),
        })
    }

    public async softDeleteById(id: number) {
        await this.updateById(id, { deleted_at: new Date() })
    }
}

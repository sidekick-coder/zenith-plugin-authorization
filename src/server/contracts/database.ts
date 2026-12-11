import type { PermissionSchema } from '#shared/schemas/permission.ts'
import type { GroupSchema } from '#shared/schemas/group.ts'
import type { GroupIdentitySchema } from '#shared/schemas/groupIdentity.ts'

export interface Tables {
    authorization__permissions: PermissionSchema
    authorization__groups: GroupSchema
    authorization__group_identities: GroupIdentitySchema
}

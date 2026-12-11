import type PermissionRepository from '#server/repositories/PermissionRepository.ts'
import type GroupRepository from '#server/repositories/GroupRepository.ts'
import type GroupIdentityRepository from '#server/repositories/GroupIdentityRepository.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface RepositoryContract {
        permissions: PermissionRepository
        groups: GroupRepository
        groupIdentities: GroupIdentityRepository
    }
}

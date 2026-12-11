import { database, defineListener, services } from '@sidekick-coder/zenith-kit/server'
import PermissionRepository from '#server/repositories/PermissionRepository.ts'
import GroupRepository from '#server/repositories/GroupRepository.ts'
import GroupIdentityRepository from '#server/repositories/GroupIdentityRepository.ts'

export default defineListener('database:ready', () => {
    services.repositories.register('permissions', new PermissionRepository(database))
    services.repositories.register('groups', new GroupRepository(database))
    services.repositories.register('groupIdentities', new GroupIdentityRepository(database))
})

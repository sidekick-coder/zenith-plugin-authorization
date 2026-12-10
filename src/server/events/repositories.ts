import { database, defineListener, services } from '@sidekick-coder/zenith-kit/server'
import PermissionRepository from '#server/repositories/PermissionRepository.ts'

export default defineListener('database:ready', () => {
    services.repositories.register('permissions', new PermissionRepository(database))
})

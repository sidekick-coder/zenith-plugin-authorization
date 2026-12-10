import type PermissionRepository from '#server/repositories/PermissionRepository.ts'

declare module '@sidekick-coder/zenith-kit/server' {
    interface RepositoryContract {
        permissions: PermissionRepository
    }
}

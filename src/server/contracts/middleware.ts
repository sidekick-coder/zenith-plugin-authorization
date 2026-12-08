export interface AuthorizationMiddlewares {
    authorize(action: string, subject: string, conditions?: Record<string, any>): Promise<void>
}

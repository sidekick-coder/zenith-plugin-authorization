import { BaseException } from '@sidekick-coder/zenith-kit/shared'

export default class Forbidden extends BaseException {
    public action: string
    public subject: string
    public conditions?: Record<string, any>

    constructor(action: string, subject: string, conditions?: Record<string, any>) {
        super(`Not authorized: "${action}" "${subject}"`, 403)

        this.name = 'Forbidden'
        this.action = action
        this.subject = subject
        this.conditions = conditions
    }

    public toJSON() {
        return {
            name: this.name,
            message: this.message,
            action: this.action,
            subject: this.subject,
            conditions: this.conditions
        }
    }
}

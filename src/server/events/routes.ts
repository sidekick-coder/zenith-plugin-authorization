import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        id: 'authorization',
        prefix: '/api/authorization',
        directory: path.resolve(import.meta.dirname, '..', 'api'),
        middleware: [
            c => c.middleware('authenticate'),
            c => c.middleware('authorize', {
                action: 'access',
                subject: 'Authorization'
            })
        ]
    })
})

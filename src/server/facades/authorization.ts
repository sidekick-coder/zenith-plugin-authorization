import { container } from '@sidekick-coder/zenith-kit/server'
import AuthorizationService from '#server/services/AuthorizationService.ts'

const authorization = container.proxy(AuthorizationService)

export default authorization

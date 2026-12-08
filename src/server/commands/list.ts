import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import authorization from '#server/facades/authorization.ts'

const command = new CliCommand('authorization:list')

command
    .helpGroup('authorization')
    .description('List all registered authorization builders')
    .requiredOption('-t, --type <type>', 'Type of identity to use for the authorization check, eg "user", "api"')
    .requiredOption('-i, --id <id>', 'ID of the identity to use for the authorization check')
    .action(async (options) => {
        const { type, id } = options

        const ability = await authorization.create({
            id,
            type,
        })

        command.table(ability.list())
    })

export default command



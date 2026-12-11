import { defineMigration } from '@sidekick-coder/zenith-kit/server'
import type { Kysely } from 'kysely'

const table = 'authorization__group_identities'
const groupsTable = 'authorization__groups'

export default defineMigration({
    async up(db: Kysely<any>) {
        await db.schema.createTable(table)
            .ifNotExists()
            .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
            .addColumn('group_id', 'integer', col => col.notNull()
                .references(`${groupsTable}.id`)
                .onDelete('cascade')
            )
            .addColumn('identity', 'varchar(255)', col => col.notNull())
            .execute()
    },
    async down(db: Kysely<any>) {
        await db.schema.dropTable(table)
            .ifExists()
            .execute()
    }
})

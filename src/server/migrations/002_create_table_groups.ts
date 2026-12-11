import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
import { sql } from 'kysely'
import type { Kysely } from 'kysely'

const groupsTable = 'authorization__groups'
const legacyGroupsTable = 'roles'
const legacyMigration = '2025_09_23_19_16_create_table_roles'

type Database = Kysely<any>

async function hasLegacyMigration() {
    const migrations = await migrator.list()

    return migrations.some(migration => (
        migration.name === legacyMigration && migration.status === 'executed'
    ))
}

async function createGroupsTable(db: Database) {
    await db.schema.createTable(groupsTable)
        .ifNotExists()
        .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
        .addColumn('name', 'varchar(255)', col => col.notNull().unique())
        .addColumn('description', 'text')
        .addColumn('created_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
        .addColumn('updated_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
        .addColumn('deleted_at', 'timestamp')
        .execute()
}

async function migrateLegacyGroupsTable(db: Database) {
    logger.warn('legacy roles migration detected, renaming roles table to authorization__groups')

    await db.schema.alterTable(legacyGroupsTable)
        .renameTo(groupsTable)
        .execute()
}

async function dropGroupsTable(db: Database) {
    await db.schema.dropTable(groupsTable).ifExists()
        .execute()
}

async function restoreLegacyGroupsTable(db: Database) {
    logger.warn('legacy roles migration detected, restoring roles table name')

    await db.schema.alterTable(groupsTable)
        .renameTo(legacyGroupsTable)
        .execute()
}

export default defineMigration({
    async up(db) {
        if (await hasLegacyMigration()) {
            await migrateLegacyGroupsTable(db)
            return
        }

        await createGroupsTable(db)
    },
    async down(db) {
        if (await hasLegacyMigration()) {
            await restoreLegacyGroupsTable(db)
            return
        }

        await dropGroupsTable(db)
    }
})

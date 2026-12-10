import { defineMigration, logger, migrator } from '@sidekick-coder/zenith-kit/server'
import { sql } from 'kysely'
import type { Kysely } from 'kysely'

const permissionsTable = 'authorization__permissions'
const legacyPermissionsTable = 'permissions'
const legacyAssignmentsTable = 'permissions_assignments'
const legacyMigration = '2025_09_23_19_17_create_table_permissions'

type Database = Kysely<any>

async function hasLegacyMigration() {
    const migrations = await migrator.list()

    return migrations.some(migration => (
        migration.name === legacyMigration && migration.status === 'executed'
    ))
}

async function createPermissionsTable(db: Database) {
    await db.schema.createTable(permissionsTable)
        .ifNotExists()
        .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
        .addColumn('description', 'text')
        .addColumn('subject', 'varchar(255)', col => col.notNull())
        .addColumn('action', 'varchar(255)', col => col.notNull())
        .addColumn('conditions', 'text')
        .addColumn('identity', 'varchar(255)')
        .addColumn('created_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
        .addColumn('updated_at', 'timestamp', col => col.notNull().defaultTo(sql`CURRENT_TIMESTAMP`))
        .addColumn('deleted_at', 'timestamp')
        .execute()
}

async function removeLegacyPermissionColumns(db: Database) {
    await db.schema.alterTable(permissionsTable)
        .dropColumn('name')
        .execute()

    await db.schema.alterTable(permissionsTable)
        .dropColumn('origin')
        .execute()
}

async function renameLegacyPermissionsTable(db: Database) {
    await db.schema.alterTable(legacyPermissionsTable)
        .renameTo(permissionsTable)
        .execute()

    await db.schema.alterTable(permissionsTable)
        .addColumn('identity', 'varchar(255)')
        .execute()
}

async function migratePermissionAssignments(db: Database) {
    const assignments = await db.selectFrom(legacyAssignmentsTable)
        .select(['permission_id', 'assignable_type', 'assignable_id'])
        .execute()
    const assignedPermissions = new Set<number>()

    for (const assignment of assignments) {
        const permission = await db.selectFrom(permissionsTable)
            .selectAll()
            .where('id', '=', assignment.permission_id)
            .executeTakeFirstOrThrow()
        const identity = `${assignment.assignable_type}:${assignment.assignable_id}`

        if (!assignedPermissions.has(assignment.permission_id)) {
            await db.updateTable(permissionsTable)
                .set({ identity })
                .where('id', '=', assignment.permission_id)
                .execute()
            assignedPermissions.add(assignment.permission_id)
            continue
        }

        const { id: _id, ...duplicate } = permission

        await db.insertInto(permissionsTable)
            .values({
                ...duplicate,
                identity,
            })
            .execute()
    }
}

async function dropLegacyAssignmentsTable(db: Database) {
    await db.schema.dropTable(legacyAssignmentsTable)
        .execute()
}

async function migrateLegacyUp(db: Database) {
    logger.warn('legacy permissions migration detected, renaming permissions tables')

    await renameLegacyPermissionsTable(db)
    await migratePermissionAssignments(db)
    await dropLegacyAssignmentsTable(db)
    await removeLegacyPermissionColumns(db)
}

async function createAssignmentsTable(db: Database) {
    await db.schema.createTable(legacyAssignmentsTable)
        .addColumn('id', 'integer', col => col.primaryKey().autoIncrement())
        .addColumn('permission_id', 'integer', col => col.notNull()
            .references(`${permissionsTable}.id`)
            .onDelete('cascade')
        )
        .addColumn('assignable_type', 'varchar(50)', col => col.notNull())
        .addColumn('assignable_id', 'varchar(255)', col => col.notNull())
        .execute()
}

async function restorePermissionAssignments(db: Database) {
    const permissions = await db.selectFrom(permissionsTable)
        .selectAll()
        .execute()

    for (const permission of permissions) {
        if (!permission.identity) {
            continue
        }

        const separator = permission.identity.indexOf(':')

        if (separator <= 0 || separator === permission.identity.length - 1) {
            throw new Error(`Invalid permission identity: ${permission.identity}`)
        }

        await db.insertInto(legacyAssignmentsTable)
            .values({
                permission_id: permission.id,
                assignable_type: permission.identity.slice(0, separator),
                assignable_id: permission.identity.slice(separator + 1),
            })
            .execute()
    }
}

async function restoreLegacyPermissionsTable(db: Database) {
    logger.warn('legacy permissions migration detected, restoring permissions table names')

    await createAssignmentsTable(db)
    await restorePermissionAssignments(db)

    const permissions = await db.selectFrom(permissionsTable)
        .select(['id', 'identity', 'action', 'subject'])
        .execute()

    await db.schema.alterTable(permissionsTable)
        .dropColumn('identity')
        .execute()

    await db.schema.alterTable(permissionsTable)
        .addColumn('name', 'varchar(255)', col => col.notNull().defaultTo('unknown'))
        .execute()

    await db.schema.alterTable(permissionsTable)
        .addColumn('origin', 'varchar(50)', col => col.notNull().defaultTo('unknown'))
        .execute()

    for (const permission of permissions) {
        await db.updateTable(permissionsTable)
            .set({
                name: `${permission.identity || 'unknown'}:${permission.action}:${permission.subject}`,
                origin: 'unknown',
            })
            .where('id', '=', permission.id)
            .execute()
    }

    await db.schema.alterTable(permissionsTable)
        .renameTo(legacyPermissionsTable)
        .execute()
}

async function dropPermissionsTable(db: Database) {
    await db.schema.dropTable(permissionsTable).ifExists()
        .execute()
}

export default defineMigration({
    async up(db) {
        if (await hasLegacyMigration()) {
            await migrateLegacyUp(db)
            return
        }

        await createPermissionsTable(db)
    },
    async down(db) {
        if (await hasLegacyMigration()) {
            await restoreLegacyPermissionsTable(db)
            return
        }

        await dropPermissionsTable(db)
    }
})

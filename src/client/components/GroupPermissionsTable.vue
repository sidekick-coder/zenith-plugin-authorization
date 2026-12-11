<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, Icon, ZAlertButton as AlertButton, ZButton as Button } from '@sidekick-coder/zenith-kit/components'
import type { GroupSchema } from '#shared/schemas/group.ts'
import type { PermissionSchema } from '#shared/schemas/permission.ts'

const group = defineModel<GroupSchema>({ required: true })
const permissions = ref<PermissionSchema[]>([])
const total = ref(0)
const loading = ref(false)
const deletingItems = ref<number[]>([])

const fields = defineFormFields({
    action: {
        component: 'text-field',
        label: $t('Action'),
    },
    subject: {
        component: 'text-field',
        label: $t('Subject'),
    },
    conditions: {
        component: 'json-input',
        label: $t('Conditions'),
        mode: 'object',
        rows: 6,
    },
    description: {
        component: 'textarea',
        label: $t('Description'),
    },
})

const columns = defineColumns<PermissionSchema>([
    {
        id: 'action',
        label: $t('Action'),
        field: 'action',
    },
    {
        id: 'subject',
        label: $t('Subject'),
        field: 'subject',
    },
    {
        id: 'conditions',
        label: $t('Conditions'),
        field: 'conditions',
    },
    {
        id: 'description',
        label: $t('Description'),
        field: 'description',
    },
    { id: 'actions' },
])

function formatConditions(conditions?: Record<string, unknown>) {
    return conditions ? JSON.stringify(conditions) : '—'
}

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ items: PermissionSchema[], total: number }>(
        '/api/authorization/permissions',
        {
            query: {
                identity: `group:${group.value.id}`,
                limit: 100,
            },
        }
    )

    if (!error) {
        permissions.value = response.items
        total.value = response.total
    }

    loading.value = false
}

async function create(data: Partial<PermissionSchema>) {
    const [error] = await fetcher.try('/api/authorization/permissions', {
        method: 'POST',
        data: {
            ...data,
            identity: `group:${group.value.id}`,
        },
    })

    if (error) {
        throw error
    }

    await load()
}

async function update(id: number, data: Partial<PermissionSchema>) {
    const [error] = await fetcher.try(`/api/authorization/permissions/${id}`, {
        method: 'PUT',
        data: {
            ...data,
            identity: `group:${group.value.id}`,
        },
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: number) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/authorization/permissions/${id}`, { method: 'DELETE' })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
</script>

<template>
    <Card>
        <CardHeader>
            <div class="flex items-start gap-3">
                <div class="flex-1">
                    <CardTitle>{{ $t('Permissions') }}</CardTitle>
                    <CardDescription>{{ $t('Permissions assigned to this group') }}</CardDescription>
                </div>
                <DialogForm
                    :fields="fields"
                    :title="$t('Add permission')"
                    :description="$t('Create a permission for this group')"
                    :handle="create"
                >
                    <Button>
                        {{ $t('Add permission') }}
                    </Button>
                </DialogForm>
            </div>
        </CardHeader>
        <CardContent>
            <DataTable
                v-model:rows="permissions"
                v-model:total="total"
                v-model:loading="loading"
                :columns="columns"
                hide-pagination
            >
                <template #row-conditions="{ row }">
                    <span class="font-mono text-xs">
                        {{ formatConditions(row.conditions) }}
                    </span>
                </template>
                <template #row-actions="{ row }">
                    <div class="flex items-center justify-end gap-2">
                        <DialogForm
                            :fields="fields"
                            :title="$t('Edit permission')"
                            :description="$t('Update group permission')"
                            :values="row"
                            :handle="(data) => update(row.id, data)"
                        >
                            <Button
                                variant="ghost"
                                size="icon"
                            >
                                <Icon name="Edit" />
                            </Button>
                        </DialogForm>
                        <AlertButton
                            variant="ghost"
                            size="icon"
                            :loading="deletingItems.includes(row.id)"
                            @confirm="destroy(row.id)"
                        >
                            <Icon name="Trash2" />
                        </AlertButton>
                    </div>
                </template>
            </DataTable>
        </CardContent>
    </Card>
</template>

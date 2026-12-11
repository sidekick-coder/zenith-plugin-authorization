<script setup lang="ts">
import { ref } from 'vue'
import { fetcher, useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormTextField, FormTextarea, ZBtn, TextField, CardFooter } from '@sidekick-coder/zenith-kit/components'
import { groupSchema } from '#shared/schemas/group.ts'
import type { GroupSchema } from '#shared/schemas/group.ts'

const group = defineModel<GroupSchema>({ required: true })
const loading = ref(false)

const { handleSubmit, resetForm } = useForm(groupSchema.update, {
    initialValues: {
        name: group.value.name,
        description: group.value.description,
    },
})

const update = handleSubmit(async (data) => {
    loading.value = true

    const [error, updatedGroup] = await fetcher.try<GroupSchema>(`/api/authorization/groups/${group.value.id}`, {
        method: 'PUT',
        data,
    })

    if (error) {
        loading.value = false
        throw error
    }

    group.value = updatedGroup
    resetForm({
        values: {
            name: updatedGroup.name,
            description: updatedGroup.description,
        },
    })
    loading.value = false
})
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>{{ $t('Group details') }}</CardTitle>
            <CardDescription>{{ $t('Update group details') }}</CardDescription>
        </CardHeader>
        <CardContent>
            <form
                class="space-y-4"
                @submit.prevent="update"
            >
                <TextField
                    :model-value="group.id"
                    :label="$t('ID')"
                    readonly
                />

                <FormTextField
                    name="name"
                    :label="$t('Name')"
                />
                <FormTextarea
                    name="description"
                    :label="$t('Description')"
                />
            </form>
        </CardContent>
        <CardFooter class="flex justify-end">
            <z-btn
                type="submit"
                :loading="loading"
            >
                {{ $t('Save') }}
            </z-btn>
        </CardFooter>
    </Card>
</template>

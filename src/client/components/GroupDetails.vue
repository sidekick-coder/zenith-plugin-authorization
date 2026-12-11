<script setup lang="ts">
import { ref } from 'vue'
import { fetcher, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormTextField, FormTextarea, ZBtn, TextField, CardFooter } from '@sidekick-coder/zenith-kit/components'
import { groupSchema } from '#shared/schemas/group.ts'
import type { GroupSchema } from '#shared/schemas/group.ts'

const group = defineModel<GroupSchema>({ required: true })
const loading = ref(false)

const { handleSubmit, values, errorBag } = useForm(groupSchema.update, { initialValues: group.value, })

async function onSucess() {
    loading.value = true

    const [error, updatedGroup] = await fetcher.try<GroupSchema>(`/api/authorization/groups/${group.value.id}`, {
        method: 'PUT',
        data: values,
    })

    if (error) {
        loading.value = false
        throw error
    }

    await new Promise(resolve => setTimeout(resolve, 500))

    group.value.name = updatedGroup.name
    group.value.description = updatedGroup.description

    loading.value = false

}

const submit = handleSubmit(onSucess, () => toastErrorBag(errorBag))
</script>

<template>
    <form @submit.prevent="submit">
        <Card>
            <CardHeader>
                <CardTitle>{{ $t('Group details') }}</CardTitle>
                <CardDescription>{{ $t('Update group details') }}</CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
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
    </form>
</template>

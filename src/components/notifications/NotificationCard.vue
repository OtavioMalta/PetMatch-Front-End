<template>
	<div class="flex flex-row justify-between items-center p-3 m-3 rounded-2xl shadow-md bg-gray-50">
		<div>
			<p class="font-bold">{{ props.title }}</p>
			{{ props.content || "" }}
		</div>
        <CircleSmall :size="12" color="#1d527e" :stroke-width="3" class="bg-primary rounded-4xl" v-if="!props.readed" />
	</div>
</template>

<script setup lang="ts">
import { CircleSmall } from 'lucide-vue-next';


const props = defineProps<{
	uuid: string
	title: string
	content: string | undefined
	readed: boolean
}>();

</script>
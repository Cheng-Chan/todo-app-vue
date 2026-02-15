<script setup>

import { useTodo } from '../composables/useTodo';

const { input, addTodo } = useTodo();

const handleBlur = () => {
    if (input.value.trim()) addTodo();
};

</script>

<template>
    <input
        @blur="handleBlur"
        @keyup.enter="addTodo"
        v-model="input"
        type="text"
        placeholder="Task"
        class="w-full max-w-2xl 
            h-12 px-4 
            rounded-lg 
            bg-white 
            shadow-md 
            border border-gray-300
            focus:outline-none 
            focus:ring-2 focus:ring-blue-[#3B82F6]
            focus:border-blue-[#3B82F6]
            transition duration-200"
    />
</template>
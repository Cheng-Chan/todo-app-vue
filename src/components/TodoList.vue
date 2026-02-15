<script setup>

import { ref, nextTick } from 'vue'
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'

import { useTodo } from '../composables/useTodo';

const editingId = ref(null)
const text = ref('')
const { todos, updateTodoTask, removeTodo } = useTodo();
const editInput = ref([])
const currentText = ref('')


const startEdit = async (todo) => {
  editingId.value = todo.id
  text.value = todo.todo
  currentText.value = todo.todo

  await nextTick()

  const el = editInput.value.find(input => input && input.offsetParent !== null)

  if (el) {
    el.focus()
  }
}

const saveEdit = async (todo) => {
  const trimmed = text.value.trim()

  if (!trimmed) {
    editingId.value = null
    return
  }

  if (trimmed !== currentText.value) {
    await updateTodoTask(todo.id, { todo: trimmed })
  }

  editingId.value = null
}

</script>

<template>
    <div
      v-for="todo in todos"
      :key="todo.id"
      class="w-full max-w-2xl
             min-h-[60px]
             bg-white
             shadow-md
             rounded-lg
             border border-gray-200
             px-5 py-4
             flex items-center justify-between
             transition duration-200 hover:shadow-lg"
    >
      <div class="flex items-center gap-3">
        <input
          type="checkbox"
          :checked="todo.isComplete"
          @change="updateTodoTask(todo.id, {isComplete : !todo.isComplete})"
          class="w-5 h-5 accent-slate-400 cursor-pointer"
        />
        <span
          :class="todo.isComplete ? 'line-through text-gray-400' : 'text-gray-700'"
          class="text-base"
          v-if="editingId !== todo.id"
        >
          {{ todo.todo }}
        </span>
        <input
          v-show="editingId === todo.id"
          ref="editInput"
          v-model="text"
          @keyup.enter="saveEdit(todo)"
          @blur="saveEdit(todo)"
          class="border-b border-gray-300 outline-none text-base w-100"
        />
      </div>

      <div class="flex items-center gap-4">
        <button
          class="text-gray-400 hover:text-blue-500 transition"
        >
          <PencilIcon class="w-5 h-5 cursor-pointer" @click="startEdit(todo)"/>
        </button>

        <button
          class="text-gray-400 hover:text-red-500 transition"
        >
          <TrashIcon class="w-5 h-5 cursor-pointer" @click="removeTodo(todo.id)" />
        </button>
      </div>
    </div>
</template>
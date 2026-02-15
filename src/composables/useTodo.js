import { ref, onMounted } from "vue";
import { v4 as uuidv4 } from "uuid";
import { createTodo, updateTodo, deleteTodo } from "../api/todo";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";


const todos = ref([]);
const input = ref("");

export function useTodo() {

    onMounted(() => {
        onSnapshot(collection(db, "todo"), (snapshot) => {
            todos.value = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        });
    });

    const addTodo = async () => {
        const text = input.value.trim();
        if (!text) return;

        await createTodo({
        id: uuidv4(),
        todo: text,
        isComplete: false
        });

        input.value = "";
    };

    const updateTodoTask = async (id, data) => {
        await updateTodo(id, data)
    }

    const removeTodo = async (id) => {
        await deleteTodo(id)
    }

    return {
        input,
        addTodo,
        todos,
        updateTodoTask,
        removeTodo
    };
}
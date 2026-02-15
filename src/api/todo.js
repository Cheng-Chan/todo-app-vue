import { collection, doc, setDoc, getDocs, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

const todoCollection = collection(db, "todo");

export const createTodo = async (payload) => {
  await setDoc(doc(todoCollection, payload.id), payload);
};

export const getTodo = async () => {
    const querySnapShot = await getDocs(collection, (db, "todo"));
    return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
}

export const updateTodo = async (id, data) => {
    const todoRef = doc(db, "todo", id)
    await updateDoc(todoRef, data)
}

export const deleteTodo = async (id) => {
  const todoRef = doc(db, "todo", id)
  await deleteDoc(todoRef)
}
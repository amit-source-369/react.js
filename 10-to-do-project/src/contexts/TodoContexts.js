import { createContext, useContext } from "react";

export const TodoContexts = createContext({
    todos: [
        {
            id: 1,
            todo: " Todo task",
            completed: false
        }
    ],
    addTodo: (todo) => {},
    updatedTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}
})

export const useTodo = () => {
    return useContext(TodoContexts)
}

export const TodoProvider = TodoContexts.Provider
import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { createMMKV } from 'react-native-mmkv';
import { Todo } from '../types';

const storage = createMMKV({
  id: 'tasked-todo-storage',
});

const mmkvStorage: StateStorage = {
  getItem: (name: string): string | null => {
    const value = storage.getString(name);
    return value ?? null;
  },
  setItem: (name: string, value: string): void => {
    storage.set(name, value);
  },
  removeItem: (name: string): void => {
    storage.remove(name);
  },
};

interface TodoState {
  todos: Todo[];
  
  addTodo: (title: string) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, title: string) => void;
  deleteTodo: (id: string) => void;
  reorderTodos: (todos: Todo[]) => void;
}

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],

      addTodo: (title: string) => {
        if (!title.trim()) return;
        
        const newTodo: Todo = {
          id: generateId(),
          title: title.trim(),
          completed: false,
          createdAt: Date.now(),
        };

        set((state) => ({
          todos: [newTodo, ...state.todos],
        }));
      },

      toggleTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },

      updateTodo: (id: string, title: string) => {
        if (!title.trim()) return;
        
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, title: title.trim() } : todo
          ),
        }));
      },

      deleteTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      reorderTodos: (todos: Todo[]) => {
        set({ todos });
      },
    }),
    {
      name: 'todo-storage',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);

export const selectTodos = (state: TodoState) => state.todos;
export const selectActiveTodos = (state: TodoState) => 
  state.todos.filter((todo) => !todo.completed);
export const selectCompletedTodos = (state: TodoState) => 
  state.todos.filter((todo) => todo.completed);

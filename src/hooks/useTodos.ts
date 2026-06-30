import {Todo} from "@/types/todo";
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {STORAGE_KEY} from "@/constants/storage";

const defaultTodos: Todo[] = [
    {
        id: 1,
        title: 'Create todo app React Native',
        isCompleted: true,
    },
    {
        id: 2,
        title: 'Test todo',
        isCompleted: false,
    }
]

const useTodos = () => {
    const [todos, setTodos] = useState<Todo[]>(defaultTodos)

    const [isLoading, setIsLoading] = useState(false);

    const loadTodos = async () => {
        try {
            const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);
            if (storedTodos) {
                setTodos(JSON.parse(storedTodos));
            } else {
                setTodos(defaultTodos);
            }
        } catch (e) {
            setTodos(defaultTodos);
        } finally {
            setIsLoading(false);
        }
    };

    const saveTodos = async () => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch (e) {
            console.log(e);
        }
    };

    const completedTodos = todos.filter(todo => todo.isCompleted)

    const addTodo = (title: string) => {
        setTodos(prevState => ([
            ...prevState,
            {
                id: Date.now(),
                title,
                isCompleted: false,
            }
        ]))
    }

    const onDeleteTodo = (id: number) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const onCheckTodo = (id: number) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
            )
        );
    };

    const onUpdateTodo = (id: number, title: string) => {
        setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)));
    };

    useEffect(() => {
        loadTodos();
    }, []);

    useEffect(() => {
        if (!isLoading) {
            saveTodos();
        }
    }, [todos]);

    return {
        todos,
        completedTodos,
        addTodo,
        onDeleteTodo,
        onCheckTodo,
        onUpdateTodo
    }
}

export default useTodos
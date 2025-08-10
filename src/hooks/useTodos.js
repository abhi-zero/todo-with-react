import {useState, useEffect} from 'react'

export default function (){
    const [todos, setTodos] = useState(()=>{
        const storedTodos = localStorage.getItem('todos')
        return storedTodos ? JSON.parse(storedTodos) : [];
    })

    useEffect(()=>{
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

    const addTodo = (text) =>{
        setTodos([...todos, { id: crypto.randomUUID(), text, complete : false}]);
    }

    const toggleComplete = (id) => {
        setTodos(
            todos.map(todo => todo.id === id ? {...todo, complete: !todo.complete} : todo)
        )
    }

    const deleteTodo = (id) => {
        setTodos(
            todos.filter(todo => todo.id!== id)
        )
    }

    const deleteCompletedTodos = () => {
        setTodos(
            todos.filter(todo =>!todo.complete)
        )
    }

    return [todos ,addTodo, toggleComplete, deleteTodo, deleteCompletedTodos]
}
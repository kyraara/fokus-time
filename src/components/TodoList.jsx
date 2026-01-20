import { useState, useEffect } from 'react';

const sendNotification = (type, message) => {
    if (window.addPodoNotification) {
        window.addPodoNotification(type, message);
    }
};

const TodoList = ({ isDark }) => {
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem('pomodoro-todos');
        return saved ? JSON.parse(saved) : [];
    });
    const [newTodo, setNewTodo] = useState('');

    useEffect(() => {
        localStorage.setItem('pomodoro-todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (newTodo.trim()) {
            setTodos([...todos, { id: Date.now(), text: newTodo.trim(), done: false }]);
            sendNotification('info', `+ Task: "${newTodo.trim()}"`);
            setNewTodo('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map((todo) => {
            if (todo.id === id) {
                if (!todo.done) {
                    sendNotification('success', `✓ Done: "${todo.text}"`);
                }
                return { ...todo, done: !todo.done };
            }
            return todo;
        }));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    const moveUp = (index) => {
        if (index === 0) return;
        const newTodos = [...todos];
        [newTodos[index - 1], newTodos[index]] = [newTodos[index], newTodos[index - 1]];
        setTodos(newTodos);
    };

    const moveDown = (index) => {
        if (index === todos.length - 1) return;
        const newTodos = [...todos];
        [newTodos[index], newTodos[index + 1]] = [newTodos[index + 1], newTodos[index]];
        setTodos(newTodos);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') addTodo();
    };

    const completedCount = todos.filter(t => t.done).length;

    return (
        <div className="notebook">
            <div className="spiral-binding">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="spiral-hole" />
                ))}
            </div>

            <div className="p-4">
                <h2 className={`text-xl mb-3 ${isDark ? 'font-code text-terminal-green' : 'handwritten text-2xl text-ink'}`}>
                    {isDark ? '$ todo --list' : '📋 To Do List'}
                </h2>

                <div className="flex gap-2 mb-4">
                    <input
                        type="text"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder={isDark ? 'todo add "task"' : 'Add task...'}
                        className="paper-input flex-1 text-sm"
                    />
                    <button
                        onClick={addTodo}
                        className={`w-8 h-8 rounded flex items-center justify-center text-white text-lg transition-transform hover:scale-110 ${isDark ? 'bg-terminal-green' : 'bg-card-border hover:bg-card-border-dark'
                            }`}
                    >
                        +
                    </button>
                </div>

                <div className="space-y-1 max-h-64 overflow-y-auto">
                    {todos.length === 0 ? (
                        <p className={`text-center py-4 ${isDark ? 'font-code text-sm text-dark-text-dim' : 'handwritten text-lg text-ink-light'}`}>
                            {isDark ? '// No tasks' : 'No tasks yet ✨'}
                        </p>
                    ) : (
                        todos.map((todo, index) => (
                            <div key={todo.id} className="flex items-center gap-2 py-2 border-b border-dashed border-card-border/30 group">
                                {/* Priority arrows */}
                                <div className="flex flex-col opacity-0 group-hover:opacity-60 transition-opacity">
                                    <button
                                        onClick={() => moveUp(index)}
                                        disabled={index === 0}
                                        className={`text-xs leading-none px-1 hover:text-terminal-green transition-colors ${index === 0 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                                        title="Move up"
                                    >
                                        ▲
                                    </button>
                                    <button
                                        onClick={() => moveDown(index)}
                                        disabled={index === todos.length - 1}
                                        className={`text-xs leading-none px-1 hover:text-terminal-green transition-colors ${index === todos.length - 1 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
                                        title="Move down"
                                    >
                                        ▼
                                    </button>
                                </div>

                                {/* Priority number */}
                                <span className={`text-xs w-4 text-center ${isDark ? 'font-code text-dark-text-dim' : 'text-ink-light'}`}>
                                    {index + 1}
                                </span>

                                {/* Checkbox */}
                                <div
                                    onClick={() => toggleTodo(todo.id)}
                                    className={`checkbox-circle ${todo.done ? 'checked' : ''}`}
                                />

                                {/* Task text */}
                                <span className={`flex-1 ${isDark ? 'font-code text-sm' : 'handwritten text-lg'} ${todo.done ? 'task-done' : ''}`}>
                                    {todo.text}
                                </span>

                                {/* Delete button */}
                                <button
                                    onClick={() => deleteTodo(todo.id)}
                                    className="delete-btn opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    ×
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {todos.length > 0 && (
                    <div className={`mt-4 pt-3 border-t border-dashed text-center text-xs ${isDark ? 'border-dark-border font-code text-terminal-green' : 'border-card-border text-ink-light'
                        }`}>
                        {isDark ? `> ${completedCount}/${todos.length} completed` : `${completedCount} / ${todos.length} completed`}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TodoList;

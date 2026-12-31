
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/TodoDashboard.css";

const TodoDashboard = () => {

    const [todos, setTodos] = useState([
        {
            id: 1,
            title: "Complete React fundamentals",
            isComplete: true
        },
        {
            id: 2,
            title: "Build Express CRUD APIs",
            isComplete: false
        },
        {
            id: 3,
            title: "Connect MongoDB with Mongoose",
            isComplete: false
        },
        {
            id: 4,
            title: "Prepare for technical demo",
            isComplete: false
        }
    ]);

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    const handleEdit = (todo) => {
        setEditingId(todo.id);
        setEditTitle(todo.title);
    };

    const handleSave = (id) => {
        if (!editTitle.trim()) return;

        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, title: editTitle.trim() }
                    : todo
            )
        );

        setEditingId(null);
        setEditTitle("");
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditTitle("");
    };

    return (
        <div className="todo-page">

            <header className="todo-header">
                <h2>TaskFlow</h2>

                <Link to="/login" className="logout-link">
                    Logout
                </Link>
            </header>

            <main className="todo-container">

                <div className="todo-heading">
                    <h1>My Todos</h1>
                    <p>Keep track of your daily tasks.</p>
                </div>

                <div className="todo-input-box">
                    <input
                        type="text"
                        placeholder="Add a new task..."
                    />

                    <button className="primary-btn">
                        + Add
                    </button>
                </div>

                <div className="todo-filters">
                    <button className="filter active">All</button>
                    <button className="filter">Pending</button>
                    <button className="filter">Completed</button>
                </div>

                <div className="todo-list">

                    {todos.map((todo) => (
                        <div className="todo-item" key={todo.id}>

                            <div className="todo-info">

                                <input
                                    type="checkbox"
                                    checked={todo.isComplete}
                                    readOnly
                                />

                                {editingId === todo.id ? (
                                    <input
                                        type="text"
                                        className="edit-todo-input"
                                        value={editTitle}
                                        onChange={(e) =>
                                            setEditTitle(e.target.value)
                                        }
                                        autoFocus
                                    />
                                ) : (
                                    <span className={
                                        todo.isComplete ? "completed" : ""
                                    }>
                                        {todo.title}
                                    </span>
                                )}

                            </div>

                            <div className="todo-actions">

                                {editingId === todo.id ? (
                                    <>
                                        <button
                                            className="save-btn"
                                            onClick={() => handleSave(todo.id)}
                                        >
                                            Save
                                        </button>

                                        <button
                                            className="cancel-btn"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            className="icon-btn"
                                            aria-label="Edit todo"
                                            onClick={() => handleEdit(todo)}
                                        >
                                            ✎
                                        </button>

                                        <button
                                            className="icon-btn delete-btn"
                                            aria-label="Delete todo"
                                        >
                                            🗑
                                        </button>
                                    </>
                                )}

                            </div>

                        </div>
                    ))}

                </div>

                <p className="todo-footer">
                    You have {todos.length} tasks in your list.
                </p>

            </main>
        </div>
    );
};

export default TodoDashboard;

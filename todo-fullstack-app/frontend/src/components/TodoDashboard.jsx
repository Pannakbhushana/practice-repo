import "../App.css";

const TodoDashboard = () => {
    const todos = [
        {
            id: 1,
            title: "Complete React fundamentals",
            completed: true,
            category: "Learning"
        },
        {
            id: 2,
            title: "Build Express CRUD APIs",
            completed: false,
            category: "Development"
        },
        {
            id: 3,
            title: "Connect MongoDB with Mongoose",
            completed: false,
            category: "Development"
        },
        {
            id: 4,
            title: "Prepare for technical demo",
            completed: false,
            category: "Personal"
        }
    ];

    return (
        <div className="dashboard-page">
            <aside className="sidebar">
                <div className="dashboard-brand">
                    <span className="brand-icon">✓</span>
                    <h2>TaskFlow</h2>
                </div>

                <div className="sidebar-section">
                    <p className="sidebar-label">MENU</p>

                    <div className="sidebar-link active">
                        <span>▦</span> All Tasks
                    </div>

                    <div className="sidebar-link">
                        <span>◷</span> Today
                    </div>

                    <div className="sidebar-link">
                        <span>✓</span> Completed
                    </div>
                </div>

                <div className="sidebar-bottom">
                    <div className="user-profile">
                        <div className="avatar">R</div>
                        <div>
                            <strong>Rahul Mishra</strong>
                            <small>Personal account</small>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-header">
                    <div>
                        <h1>My Tasks</h1>
                        <p>Manage your tasks and stay productive.</p>
                    </div>

                    <div className="header-date">
                        My Workspace
                    </div>
                </header>

                <section className="task-summary">
                    <div className="summary-card">
                        <span>Total Tasks</span>
                        <h2>4</h2>
                    </div>

                    <div className="summary-card">
                        <span>Completed</span>
                        <h2>1</h2>
                    </div>

                    <div className="summary-card">
                        <span>Pending</span>
                        <h2>3</h2>
                    </div>
                </section>

                <section className="todo-section">
                    <div className="todo-section-header">
                        <div>
                            <h2>My Todo List</h2>
                            <p>Your tasks for a productive day.</p>
                        </div>

                        <button className="primary-btn add-btn">
                            + Add Task
                        </button>
                    </div>

                    <div className="todo-input-box">
                        <input
                            type="text"
                            placeholder="What needs to be done?"
                        />
                        <button className="primary-btn">
                            Add Todo
                        </button>
                    </div>

                    <div className="todo-filters">
                        <span className="filter active">All Tasks</span>
                        <span className="filter">Pending</span>
                        <span className="filter">Completed</span>
                    </div>

                    <div className="todo-list">
                        {todos.map((todo) => (
                            <div className="todo-item" key={todo.id}>
                                <div className="todo-info">
                                    <input
                                        type="checkbox"
                                        defaultChecked={todo.completed}
                                    />

                                    <div>
                                        <h3 className={
                                            todo.completed ? "completed" : ""
                                        }>
                                            {todo.title}
                                        </h3>
                                        <span className="todo-category">
                                            {todo.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="todo-actions">
                                    <button className="icon-btn" aria-label="Edit todo">
                                        ✎
                                    </button>
                                    <button className="icon-btn delete-btn" aria-label="Delete todo">
                                        🗑
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default TodoDashboard;

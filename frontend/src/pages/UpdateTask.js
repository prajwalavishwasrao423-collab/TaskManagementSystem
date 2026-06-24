import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function UpdateTask() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    const [task, setTask] = useState({
        title: "",
        description: "",
        priority: "MEDIUM",
        status: "PENDING",
        due_date: "",
        assigned_to: "",
    });

    useEffect(() => {
        fetchTask();
        fetchUsers();
    }, []);

    const fetchTask = async () => {

        const token = localStorage.getItem("access");

        const response = await api.get(`tasks/${id}/`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        setTask(response.data);
    };

    const fetchUsers = async () => {

        const token = localStorage.getItem("access");

        const response = await api.get("users/", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        setUsers(response.data);
    };

    const handleChange = (e) => {

        setTask({
            ...task,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("access");

        await api.put(
            `tasks/${id}/`,
            task,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        alert("Task Updated Successfully!");

        navigate("/tasks");
    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2>Edit Task</h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            className="form-control mb-3"
                            name="title"
                            value={task.title}
                            onChange={handleChange}
                        />

                        <textarea
                            className="form-control mb-3"
                            name="description"
                            value={task.description}
                            onChange={handleChange}
                        />

                        <select
                            className="form-select mb-3"
                            name="priority"
                            value={task.priority}
                            onChange={handleChange}
                        >
                            <option value="LOW">LOW</option>
                            <option value="MEDIUM">MEDIUM</option>
                            <option value="HIGH">HIGH</option>
                        </select>

                        <select
                            className="form-select mb-3"
                            name="status"
                            value={task.status}
                            onChange={handleChange}
                        >
                            <option value="PENDING">PENDING</option>
                            <option value="IN_PROGRESS">IN PROGRESS</option>
                            <option value="COMPLETED">COMPLETED</option>
                        </select>

                        <input
                            type="date"
                            className="form-control mb-3"
                            name="due_date"
                            value={task.due_date}
                            onChange={handleChange}
                        />

                        <select
                            className="form-select mb-3"
                            name="assigned_to"
                            value={task.assigned_to}
                            onChange={handleChange}
                        >
                            {users.map(user => (
                                <option
                                    key={user.id}
                                    value={user.id}
                                >
                                    {user.username} ({user.role})
                                </option>
                            ))}
                        </select>

                        <button
                            className="btn btn-warning w-100"
                        >
                            Update Task
                        </button>

                    </form>

                </div>

            </div>

        </>
    );

}

export default UpdateTask;
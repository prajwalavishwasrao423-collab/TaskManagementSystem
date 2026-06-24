import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function CreateTask() {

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
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await api.get("users/", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            console.log("Users:", response.data);

            setUsers(response.data);

        } catch (error) {

            console.error("Error loading users:", error);

            alert("Unable to load users.");

        }

    };

    const handleChange = (e) => {

        setTask({
            ...task,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        console.log("Submit clicked");
        console.log(task);

        try {

            const token = localStorage.getItem("access");

            const response = await api.post(
                "tasks/",
                task,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(response.data);

            alert("Task Created Successfully!");

            navigate("/tasks");

        } catch (error) {

            console.error(error);

            if (error.response) {
                console.log(error.response.data);
                alert(JSON.stringify(error.response.data));
            } else {
                alert("Unable to create task.");
            }

        }

    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="mb-4">
                        Create Task
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label className="form-label">
                                Title
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                name="title"
                                value={task.title}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                className="form-control"
                                rows="4"
                                name="description"
                                value={task.description}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Priority
                            </label>

                            <select
                                className="form-select"
                                name="priority"
                                value={task.priority}
                                onChange={handleChange}
                            >
                                <option value="LOW">LOW</option>
                                <option value="MEDIUM">MEDIUM</option>
                                <option value="HIGH">HIGH</option>
                            </select>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Status
                            </label>

                            <select
                                className="form-select"
                                name="status"
                                value={task.status}
                                onChange={handleChange}
                            >
                                <option value="PENDING">PENDING</option>
                                <option value="IN_PROGRESS">IN PROGRESS</option>
                                <option value="COMPLETED">COMPLETED</option>
                            </select>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Due Date
                            </label>

                            <input
                                type="date"
                                className="form-control"
                                name="due_date"
                                value={task.due_date}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Assign To
                            </label>

                            <select
                                className="form-select"
                                name="assigned_to"
                                value={task.assigned_to}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select User
                                </option>

                                {users.map((user) => (

                                    <option
                                        key={user.id}
                                        value={user.id}
                                    >
                                        {user.username} ({user.role})
                                    </option>

                                ))}

                            </select>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-success w-100"
                        >
                            Create Task
                        </button>

                    </form>

                </div>

            </div>

        </>
    );

}

export default CreateTask;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function TaskList() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {

        try {

            const token = localStorage.getItem("access");

            const response = await api.get(
                "tasks/",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setTasks(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const deleteTask = async (id) => {

        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {

            const token = localStorage.getItem("access");

            await api.delete(
                `tasks/${id}/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Task Deleted Successfully!");

            fetchTasks();

        } catch (error) {

            console.log(error);

            alert("Unable to delete task.");

        }

    };

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <h2 className="mb-4">
                    Task List
                </h2>

                <table className="table table-bordered table-hover">

                    <thead className="table-dark">

                        <tr>

                            <th>ID</th>
                            <th>Title</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Assigned To</th>
                            <th>Created By</th>
                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {tasks.map((task) => (

                            <tr key={task.id}>

                                <td>{task.id}</td>

                                <td>{task.title}</td>

                                <td>{task.priority}</td>

                                <td>{task.status}</td>

                                <td>{task.due_date}</td>

                                <td>{task.assigned_to_name}</td>

                                <td>{task.created_by_name}</td>

                                <td>

                                    {localStorage.getItem("role") !== "EMPLOYEE" && (

                                        <>

                                            <Link
                                                to={`/update-task/${task.id}`}
                                                className="btn btn-warning btn-sm me-2"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                className="btn btn-danger btn-sm me-2"
                                                onClick={() => deleteTask(task.id)}
                                            >
                                                Delete
                                            </button>

                                        </>

                                    )}

                                    <Link
                                        to={`/comments/${task.id}`}
                                        className="btn btn-info btn-sm"
                                    >
                                        Comments
                                    </Link>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default TaskList;
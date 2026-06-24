import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {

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

    const pending = tasks.filter(
        task => task.status === "PENDING"
    ).length;

    const completed = tasks.filter(
        task => task.status === "COMPLETED"
    ).length;

    return (

        <>

            <Navbar />

            <div className="container mt-5">

                <h2 className="mb-4">
                    Task Management Dashboard
                </h2>

                <div className="row">

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Total Tasks</h5>

                                <h2>{tasks.length}</h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Pending</h5>

                                <h2>{pending}</h2>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h5>Completed</h5>

                                <h2>{completed}</h2>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-4">

                    <Link
                        to="/tasks"
                        className="btn btn-primary me-3"
                    >
                        View Tasks
                    </Link>

                    {localStorage.getItem("role") !== "EMPLOYEE" && (

                        <Link
                            to="/create-task"
                            className="btn btn-success"
                        >
                            Create Task
                        </Link>

                    )}

                </div>

            </div>

        </>

    );

}

export default Dashboard;
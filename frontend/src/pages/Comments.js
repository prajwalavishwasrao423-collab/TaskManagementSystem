import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function Comments() {

    const { id } = useParams();

    const [comments, setComments] = useState([]);

    const [comment, setComment] = useState("");

    const token = localStorage.getItem("access");

    useEffect(() => {

        loadComments();

    }, []);

    const loadComments = async () => {

        try {

            const response = await api.get(
                `tasks/${id}/comments/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setComments(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load comments.");

        }

    };

    const addComment = async () => {

        if (!comment.trim()) return;

        try {

            await api.post(
                `tasks/${id}/comments/`,
                {
                    comment: comment,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setComment("");

            loadComments();

        } catch (error) {

            console.log(error);

            alert("Unable to add comment.");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="mb-4">
                    Task Comments
                </h2>

                {
                    comments.length === 0 ?

                        <p>No comments yet.</p>

                        :

                        comments.map((item) => (

                            <div
                                key={item.id}
                                className="border rounded p-3 mb-3"
                            >

                                <h6>
                                    {item.user_name}
                                </h6>

                                <p>
                                    {item.comment}
                                </p>

                                <small className="text-muted">
                                    {new Date(item.created_at).toLocaleString()}
                                </small>

                            </div>

                        ))
                }

                <textarea

                    className="form-control"

                    rows="4"

                    placeholder="Write your comment..."

                    value={comment}

                    onChange={(e) =>
                        setComment(e.target.value)
                    }

                />

                <button

                    className="btn btn-primary mt-3"

                    onClick={addComment}

                >

                    Add Comment

                </button>

                <Link
                    to="/tasks"
                    className="btn btn-secondary mt-3 ms-2"
                >
                    Back
                </Link>

            </div>

        </div>

    );

}

export default Comments;
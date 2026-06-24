from django.urls import path

from .views import (
    TaskListCreateView,
    TaskDetailView,
    CommentListCreateView,
)

urlpatterns = [
    path(
        "",
        TaskListCreateView.as_view(),
        name="task-list",
    ),

    path(
        "<int:pk>/",
        TaskDetailView.as_view(),
        name="task-detail",
    ),

    path(
        "<int:task_id>/comments/",
        CommentListCreateView.as_view(),
        name="task-comments",
    ),
]
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied

from .models import Task, Comment
from .serializers import TaskSerializer, CommentSerializer
from .services import TaskService


class TaskListCreateView(generics.ListCreateAPIView):

    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role in ["ADMIN", "MANAGER"]:
            return Task.objects.all()

        return Task.objects.filter(assigned_to=user)

    def perform_create(self, serializer):

        if self.request.user.role == "EMPLOYEE":
            raise PermissionDenied(
                "Employees cannot create tasks."
            )

        task = TaskService.create_task(
            serializer.validated_data,
            self.request.user
        )

        serializer.instance = task


class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        user = self.request.user

        if user.role in ["ADMIN", "MANAGER"]:
            return Task.objects.all()

        return Task.objects.filter(assigned_to=user)

    def perform_update(self, serializer):

        if self.request.user.role == "EMPLOYEE":
            raise PermissionDenied(
                "Employees cannot update tasks."
            )

        task = TaskService.update_task(
            self.get_object(),
            serializer.validated_data,
            self.request.user
        )

        serializer.instance = task

    def perform_destroy(self, instance):

        if self.request.user.role == "EMPLOYEE":
            raise PermissionDenied(
                "Employees cannot delete tasks."
            )

        TaskService.delete_task(instance)
    
class CommentListCreateView(generics.ListCreateAPIView):

    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Comment.objects.filter(
            task_id=self.kwargs["task_id"]
        ).order_by("created_at")

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user,
            task_id=self.kwargs["task_id"]
        )
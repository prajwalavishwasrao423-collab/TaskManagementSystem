from rest_framework import serializers
from .models import Task, Comment


class TaskSerializer(serializers.ModelSerializer):

    assigned_to_name = serializers.CharField(
        source="assigned_to.username",
        read_only=True
    )

    created_by_name = serializers.CharField(
        source="created_by.username",
        read_only=True
    )

    class Meta:
        model = Task

        fields = [
            "id",
            "title",
            "description",
            "priority",
            "status",
            "due_date",
            "assigned_to",
            "assigned_to_name",
            "created_by",
            "created_by_name",
            "created_at",
            "updated_at",
        ]

        read_only_fields = (
            "created_by",
            "created_at",
            "updated_at",
            "assigned_to_name",
            "created_by_name",
        )


class CommentSerializer(serializers.ModelSerializer):

    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:
        model = Comment

        fields = [
            "id",
            "task",
            "user",
            "user_name",
            "comment",
            "created_at",
        ]

        extra_kwargs = {
            "task": {"required": False},
            "user": {"required": False},
        }

        read_only_fields = (
            "task",
            "user",
            "user_name",
            "created_at",
        )
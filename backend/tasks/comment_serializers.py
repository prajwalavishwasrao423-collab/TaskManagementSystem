from rest_framework import serializers
from .models import Comment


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

        read_only_fields = (
            "task",
            "user",
            "user_name",
            "created_at",
        )
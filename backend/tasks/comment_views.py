from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Comment
from .comment_serializers import CommentSerializer


class CommentListCreateView(generics.ListCreateAPIView):

    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Comment.objects.filter(
            task_id=self.kwargs["task_id"]
        )

    def perform_create(self, serializer):

        serializer.save(
        task_id=self.kwargs["task_id"],
        user=self.request.user
    )
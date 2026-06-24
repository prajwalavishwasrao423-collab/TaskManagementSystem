from django.contrib import admin
from .models import Task, Comment


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "title",
        "priority",
        "status",
        "assigned_to",
        "created_by",
        "due_date",
    )

    search_fields = (
        "title",
        "assigned_to__username",
    )

    list_filter = (
        "priority",
        "status",
    )


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "task",
        "user",
        "created_at",
    )

    search_fields = (
        "task__title",
        "user__username",
    )

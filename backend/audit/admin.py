from django.contrib import admin
from .models import TaskStatusHistory


@admin.register(TaskStatusHistory)
class TaskStatusHistoryAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "task",
        "old_status",
        "new_status",
        "changed_by",
        "changed_at",
    )

    search_fields = (
        "task__title",
        "changed_by__username",
    )

    list_filter = (
        "old_status",
        "new_status",
    )

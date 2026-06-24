from .models import Task
from audit.models import TaskStatusHistory
from notifications.tasks import (
    send_task_assignment_email,
    send_status_update_email,
)


class TaskService:

    @staticmethod
    def create_task(validated_data, created_by):

        validated_data["created_by"] = created_by

        task = Task.objects.create(**validated_data)

        if task.assigned_to.email:
            send_task_assignment_email.delay(
                task.assigned_to.email,
                task.title
            )

        return task

    @staticmethod
    def update_task(task, validated_data, changed_by=None):

        old_status = task.status

        for key, value in validated_data.items():
            setattr(task, key, value)

        task.save()

        if (
            changed_by is not None
            and old_status != task.status
        ):

            TaskStatusHistory.objects.create(
                task=task,
                old_status=old_status,
                new_status=task.status,
                changed_by=changed_by,
            )

            if task.assigned_to.email:
                send_status_update_email.delay(
                    task.assigned_to.email,
                    task.title,
                    task.status,
                )

        return task

    @staticmethod
    def delete_task(task):
        task.delete()
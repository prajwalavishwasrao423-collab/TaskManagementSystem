from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings


@shared_task
def send_task_assignment_email(email, task_title):

    send_mail(
        subject="New Task Assigned",
        message=f"""
Hello,

A new task has been assigned to you.

Task: {task_title}

Please login to the Task Management System.

Thank You.
""",
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[email],
        fail_silently=False,
    )


@shared_task
def send_status_update_email(email, task_title, status):

    send_mail(
        subject="Task Status Updated",
        message=f"""
Hello,

Task '{task_title}' has been updated.

Current Status:
{status}

Thank You.
""",
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[email],
        fail_silently=False,
    )
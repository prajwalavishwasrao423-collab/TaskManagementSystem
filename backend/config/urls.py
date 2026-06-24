from django.contrib import admin
from django.urls import path, include

from users.views import CustomTokenObtainPairView

urlpatterns = [
    path("admin/", admin.site.urls),

    path(
        "api/v1/login/",
        CustomTokenObtainPairView.as_view(),
        name="login",
    ),

    path("api/v1/users/", include("users.urls")),

    path("api/v1/tasks/", include("tasks.urls")),
]
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import User
from .serializers import UserSerializer


class UserListCreateView(generics.ListCreateAPIView):

    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        user = self.request.user

        # Employee cannot access user list
        if user.role == "EMPLOYEE":
            return User.objects.none()

        # Admin and Manager can see everyone except admin
        return User.objects.exclude(role="ADMIN")


class CustomTokenObtainPairView(TokenObtainPairView):

    def post(self, request, *args, **kwargs):

        response = super().post(request, *args, **kwargs)

        if response.status_code == 200:

            user = User.objects.get(
                username=request.data["username"]
            )

            response.data["username"] = user.username
            response.data["role"] = user.role

        return response
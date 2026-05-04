from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import User


@api_view(['POST'])
def register_user(request):

    name = request.data.get("name")
    email = request.data.get("email")
    password = request.data.get("password")

    user = User.objects.create(
        name=name,
        email=email,
        password=password
    )

    return Response({"message": "User registered successfully"})
@api_view(['POST'])
def login_user(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        user = User.objects.get(email=email, password=password)

        return Response({
            "message": "Login successful",
            "user": user.name
        })

    except User.DoesNotExist:
        return Response({"error": "Invalid credentials"})
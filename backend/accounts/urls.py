from django.urls import path
from .views import register, user_login, verify_email, dashboard

urlpatterns = [
    path('register/', register),
    path('login/', user_login),
    path('verify/<str:token>/', verify_email),
    path('dashboard/', dashboard),   # ✅ ADD THIS
]
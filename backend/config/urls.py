from django.contrib import admin
from django.urls import path

from auth_system.accounts.views import (
    register,
    user_login,
    verify_email
)

from prediction.views import (
    predict_crowd,
    stations_list,
    timetable
)

urlpatterns = [

    path('admin/', admin.site.urls),

    # AUTH
    path('register/', register),
    path('login/', user_login),
    path('verify/<str:token>/', verify_email),

    # APIs
    path('api/predict/', predict_crowd),
    path('api/stations/', stations_list),
    path('api/timetable/', timetable),
]
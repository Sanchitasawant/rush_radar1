from django.contrib import admin
from django.urls import path

from accounts.views import (
    register,
    user_login,
    verify_email,
    dashboard
)

from prediction.views import (
    predict_crowd,
    stations_list,
    timetable,
    crowd_stats,
    peak_hours
)

urlpatterns = [

    path('admin/', admin.site.urls),

    # AUTH APIs
    path('register/', register),
    path('login/', user_login),
    path('verify/<str:token>/', verify_email),
    path('dashboard/', dashboard),

    # Prediction APIs
    path('api/predict/', predict_crowd),
    path('api/stations/', stations_list),
    path('api/timetable/', timetable),

    # Dashboard APIs
    path('api/crowd-stats/', crowd_stats),
    path('api/peak-hours/', peak_hours),
]
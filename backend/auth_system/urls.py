from django.contrib import admin
from django.urls import path

from accounts.views import (
    register,
    user_login,
    admin_login,
    verify_email,
    dashboard,
    otp_resend,
    otp_verify_register,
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
    path('admin-login/', admin_login),
    path('verify/<str:token>/', verify_email),
    path('dashboard/', dashboard),
    path('otp/resend/', otp_resend),
    path('otp/verify-register/', otp_verify_register),

    # Prediction APIs
    path('api/predict/', predict_crowd),
    path('api/stations/', stations_list),
    path('api/timetable/', timetable),

    # Dashboard APIs
    path('api/crowd-stats/', crowd_stats),
    path('api/peak-hours/', peak_hours),
]
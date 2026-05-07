from django.urls import path
from .views import predict_crowd, crowd_stats, peak_hours, stations_list, timetable

urlpatterns = [
    path('api/predict/', predict_crowd),
    path('api/crowd-stats/', crowd_stats),
    path('api/peak-hours/', peak_hours),
    path('api/stations/', stations_list),
    path('api/timetable/', timetable),
]
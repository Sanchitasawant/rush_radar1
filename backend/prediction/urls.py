from django.urls import path
from .views import predict_crowd, crowd_stats, peak_hours, stations_list,timetable
urlpatterns = [
    path('predict/', predict_crowd),
    path('crowd-stats/', crowd_stats),
    path('peak-hours/', peak_hours),
    path('stations/', stations_list),
    path('timetable/', timetable),
]
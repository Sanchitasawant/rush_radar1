from django.db import models
from trains.models import Train, Station

class CrowdData(models.Model):
    train = models.ForeignKey(Train, on_delete=models.CASCADE)
    station = models.ForeignKey(Station, on_delete=models.CASCADE)
    time = models.TimeField()
    day = models.CharField(max_length=20)
    weather = models.CharField(max_length=20)
    crowd_level = models.CharField(max_length=20)

    def __str__(self):
        return f"{self.train} - {self.station} - {self.crowd_level}"

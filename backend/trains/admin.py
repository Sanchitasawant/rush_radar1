from django.contrib import admin
from .models import Train
from .models import Station
admin.site.register(Station)
admin.site.register(Train)
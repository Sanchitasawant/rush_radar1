from rest_framework import serializers
from .models import CrowdData

class CrowdDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = CrowdData
        fields = '__all__'
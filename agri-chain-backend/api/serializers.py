from rest_framework import serializers
from .models import Farmer, Subsidy, ProductBatch, LedgerBlock

class LedgerBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = LedgerBlock
        fields = '__all__'

class FarmerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Farmer
        fields = '__all__'

class SubsidySerializer(serializers.ModelSerializer):
    farmer_name = serializers.ReadOnlyField(source='farmer.name')
    class Meta:
        model = Subsidy
        fields = '__all__'

class ProductBatchSerializer(serializers.ModelSerializer):
    farmer_name = serializers.ReadOnlyField(source='farmer.name')
    origin = serializers.ReadOnlyField(source='farmer.state')
    class Meta:
        model = ProductBatch
        fields = '__all__'
from django.db import models

class LedgerBlock(models.Model):
    index = models.IntegerField(unique=True)
    previous_hash = models.CharField(max_length=64)
    current_hash = models.CharField(max_length=64)
    timestamp = models.FloatField()
    event_type = models.CharField(max_length=100)
    payload = models.JSONField(default=dict)

    def __str__(self):
        return f"Block #{self.index} - {self.event_type}"

class Farmer(models.Model):
    farmer_id = models.CharField(max_length=30, unique=True)
    name = models.CharField(max_length=150)
    state = models.CharField(max_length=100, default="West Bengal")
    district = models.CharField(max_length=100)
    land_acres = models.FloatField()
    primary_crop = models.CharField(max_length=100)
    blockchain_hash = models.CharField(max_length=64, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.farmer_id})"

class Subsidy(models.Model):
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE, related_name="subsidies")
    scheme_name = models.CharField(max_length=150)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=50, default="APPROVED")
    blockchain_hash = models.CharField(max_length=64, blank=True)
    disbursed_at = models.DateTimeField(auto_now_add=True)

class ProductBatch(models.Model):
    batch_id = models.CharField(max_length=50, unique=True) # e.g. AGRI-WHT-2026-00931
    farmer = models.ForeignKey(Farmer, on_delete=models.CASCADE)
    crop_name = models.CharField(max_length=100)
    harvest_date = models.DateField()
    organic_certified = models.BooleanField(default=True)
    current_stage = models.CharField(max_length=100, default="FARM") # FARM, COLLECTION, WAREHOUSE, DISTRIBUTOR, RETAIL
    blockchain_hash = models.CharField(max_length=64, blank=True)
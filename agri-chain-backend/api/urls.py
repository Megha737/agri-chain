from django.urls import path
from .views import StatsView, FarmerListCreateView, SubsidyDisburseView, LedgerListView, ProductVerifyView

urlpatterns = [
    path('stats/', StatsView.as_view(), name='stats'),
    path('farmers/', FarmerListCreateView.as_view(), name='farmers'),
    path('subsidies/disburse/', SubsidyDisburseView.as_view(), name='subsidy-disburse'),
    path('ledger/', LedgerListView.as_view(), name='ledger-list'),
    path('products/<str:batch_id>/verify/', ProductVerifyView.as_view(), name='product-verify'),
]
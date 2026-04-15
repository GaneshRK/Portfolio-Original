from django.contrib import admin
from .models import SiteProfile

@admin.register(SiteProfile)
class SiteProfileAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'title']
    search_fields = ['full_name', 'title']
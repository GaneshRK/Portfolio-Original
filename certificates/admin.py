from django.contrib import admin
from .models import Certificate

@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ['title', 'organization', 'issued_date']
    search_fields = ['title', 'organization']
    list_filter = ['issued_date']
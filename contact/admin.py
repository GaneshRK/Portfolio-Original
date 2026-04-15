from django.contrib import admin
from .models import ContactMessage

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'created_at']
    search_fields = ['name', 'email']
    readonly_fields = ['name', 'email', 'message', 'created_at']

    def has_add_permission(self, request):
        return False  # Prevent manual creation

    def has_delete_permission(self, request, obj=None):
        return True  # Allow delete if needed
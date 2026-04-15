from django.shortcuts import render
from .models import Certificate

def certificate_list(request):
    certificates = Certificate.objects.all().order_by('-issued_date')

    context = {
        'certificates': certificates
    }
    return render(request, 'certificates/certificates.html', context)
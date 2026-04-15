from django.shortcuts import render
from .models import SiteProfile
from skills.models import Skill
from projects.models import Project
from certificates.models import Certificate

def home(request):
    profile = SiteProfile.objects.first()
    skills = Skill.objects.all()
    projects = Project.objects.all().order_by('-created_at')[:6]
    certificates = Certificate.objects.all()

    context = {
        'profile': profile,
        'skills': skills,
        'projects': projects,
        'certificates': certificates,
    }
    return render(request, 'home/home.html', context)


def about(request):
    profile = SiteProfile.objects.first()
    return render(request, 'about/about.html', {'profile': profile})

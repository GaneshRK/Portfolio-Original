from django.shortcuts import render
from .models import Skill

def skill_list(request):
    skills = Skill.objects.all()

    context = {
        'skills': skills
    }
    return render(request, 'skills/skills.html', context)
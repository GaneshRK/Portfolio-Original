from django.shortcuts import render
from .forms import ContactForm
from .models import ContactMessage
from core.models import SiteProfile   # ✅ ADD THIS

def contact(request):
    from core.models import SiteProfile
    profile = SiteProfile.objects.first()

    form = ContactForm()
    success = False   # ✅ NEW

    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            ContactMessage.objects.create(
                name=form.cleaned_data['name'],
                email=form.cleaned_data['email'],
                message=form.cleaned_data['message']
            )
            form = ContactForm()
            success = True   # ✅ TRIGGER POPUP

    return render(request, "contact/contact.html", {
        "form": form,
        "profile": profile,
        "success": success   # ✅ PASS
    })
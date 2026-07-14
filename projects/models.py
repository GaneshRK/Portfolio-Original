from django.db import models
from django.utils.text import slugify


class Project(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)

    short_desc = models.CharField(
        max_length=180,
        blank=True,
        help_text="Short project summary"
    )

    description = models.TextField()

    image = models.ImageField(
        upload_to='projects/',
        blank=True,
        null=True
    )

    github_link = models.URLField(blank=True, null=True)
    live_link = models.URLField(blank=True, null=True)

    tech_stack = models.CharField(max_length=300)

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
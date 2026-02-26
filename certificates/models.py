from django.db import models

class Certificate(models.Model):
    title = models.CharField(max_length=200)
    organization = models.CharField(max_length=200)
    image = models.ImageField(upload_to='certificates/')
    issued_date = models.DateField()

    def __str__(self):
        return self.title
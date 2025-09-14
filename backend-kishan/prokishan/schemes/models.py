from django.db import models

class Scheme(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(default='')
    benefits = models.TextField(default='')
    eligibility = models.TextField(default='')
    application_link = models.URLField(default='')
    state = models.CharField(max_length=100, default='')
    type_of_support = models.CharField(max_length=100, default='')
    required_documents = models.TextField(default='')

    def __str__(self):
        return self.title
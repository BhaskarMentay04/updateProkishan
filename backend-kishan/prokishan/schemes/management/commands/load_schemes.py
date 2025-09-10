import json
from django.core.management.base import BaseCommand
from schemes.models import Scheme

class Command(BaseCommand):
    help = 'Load schemes from JSON file'

    def handle(self, *args, **kwargs):
        with open('c:/Users/Hp/OneDrive/Desktop/prokishan-main/backend-kishan/prokishan/schemes/data/schemes.json') as f:
            schemes = json.load(f)

        for scheme_data in schemes:
            Scheme.objects.get_or_create(
                title=scheme_data['title'],
                defaults=scheme_data
            )

        self.stdout.write(self.style.SUCCESS('Successfully loaded schemes'))

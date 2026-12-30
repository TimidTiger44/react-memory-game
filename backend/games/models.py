from django.db import models
from django.contrib.auth.models import AbstractUser
from django.conf import settings

# Create your models here.

class User(AbstractUser):
    pass

class Game(models.Model):
    PAIR_COUNT_CHOICES = [
        (4, "4 Pairs"),
        (6, "6 Pairs"),
        (8, "8 Pairs"),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    score = models.PositiveIntegerField()
    pair_count = models.PositiveSmallIntegerField("number of card pairs", choices=PAIR_COUNT_CHOICES )
    timestamp = models.DateTimeField(auto_now_add=True)


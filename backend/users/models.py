from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
	class Role(models.TextChoices):
		USER = 'user', 'User'
		ADMIN = 'admin', 'Admin'

	email = models.EmailField(unique=True)
	role = models.CharField(max_length=20, choices=Role.choices, default=Role.USER)

	REQUIRED_FIELDS = ['email']

	def __str__(self) -> str:
		return self.username

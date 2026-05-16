from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
	class Role(models.TextChoices):
		USER = 'user', 'User'
		MODERATOR = 'moderator', 'Moderator'
		ANALYST = 'analyst', 'Analyst'
		ADMIN = 'admin', 'Admin'
		SUPER_ADMIN = 'super_admin', 'Super Admin'

	email = models.EmailField(unique=True)
	role = models.CharField(max_length=20, choices=Role.choices, default=Role.USER)
	position = models.CharField(max_length=120, blank=True)

	REQUIRED_FIELDS = ['email']

	def __str__(self) -> str:
		return self.username


class Favorite(models.Model):
	user = models.ForeignKey('users.User', on_delete=models.CASCADE, related_name='favorites')
	restaurant = models.ForeignKey('restaurants.Restaurant', on_delete=models.CASCADE, related_name='favorited_by')
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		constraints = [
			models.UniqueConstraint(fields=['user', 'restaurant'], name='unique_user_restaurant_favorite')
		]
		ordering = ['-created_at']

	def __str__(self) -> str:
		return f'{self.user.username} -> {self.restaurant.name}'

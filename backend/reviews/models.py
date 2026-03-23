from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from restaurants.models import Restaurant


class Review(models.Model):
	restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name='reviews')
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews')
	rating = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
	comment = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		ordering = ['-created_at']

	def __str__(self) -> str:
		return f'{self.user.username} - {self.restaurant.name} ({self.rating})'

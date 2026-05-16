from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from restaurants.models import Restaurant


class Review(models.Model):
	class ModerationStatus(models.TextChoices):
		PENDING = 'pending', 'Pending'
		APPROVED = 'approved', 'Approved'
		REJECTED = 'rejected', 'Rejected'

	restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name='reviews')
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews')
	rating = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
	comment = models.TextField()
	moderation_status = models.CharField(max_length=20, choices=ModerationStatus.choices, default=ModerationStatus.PENDING)
	moderation_note = models.CharField(max_length=255, blank=True)
	moderated_at = models.DateTimeField(blank=True, null=True)
	moderated_by = models.ForeignKey(
		settings.AUTH_USER_MODEL,
		on_delete=models.SET_NULL,
		related_name='moderated_reviews',
		blank=True,
		null=True,
	)
	created_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		ordering = ['-created_at']
		constraints = [
			models.UniqueConstraint(fields=['restaurant', 'user'], name='unique_review_per_user_restaurant')
		]

	def __str__(self) -> str:
		return f'{self.user.username} - {self.restaurant.name} ({self.rating})'

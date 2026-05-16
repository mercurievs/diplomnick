from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.text import slugify


class Restaurant(models.Model):
	name = models.CharField(max_length=255)
	slug = models.SlugField(max_length=255, unique=True, blank=True)
	description = models.TextField()
	address = models.CharField(max_length=255)
	phone = models.CharField(max_length=30)
	email = models.EmailField(blank=True)
	website = models.URLField(blank=True)
	image_url = models.URLField(blank=True)
	cuisine_type = models.CharField(max_length=100)
	price_range = models.CharField(max_length=10)
	rating = models.FloatField(default=0, validators=[MinValueValidator(0), MaxValueValidator(5)])
	total_reviews = models.PositiveIntegerField(default=0)
	popularity = models.PositiveIntegerField(default=0)
	view_count = models.PositiveIntegerField(default=0)
	opening_time = models.TimeField()
	closing_time = models.TimeField()
	image = models.ImageField(upload_to='restaurants/', blank=True, null=True)
	latitude = models.DecimalField(max_digits=9, decimal_places=6, default=41.428000)
	longitude = models.DecimalField(max_digits=9, decimal_places=6, default=75.992000)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	class Meta:
		ordering = ['-created_at']

	def save(self, *args, **kwargs):
		if not self.slug:
			self.slug = slugify(self.name)
		super().save(*args, **kwargs)

	def __str__(self) -> str:
		return self.name

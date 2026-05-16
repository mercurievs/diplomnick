from django.contrib.auth import get_user_model
from django.utils import timezone
from restaurants.models import Restaurant
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Review

User = get_user_model()


class ReviewsApiTests(APITestCase):
	def setUp(self):
		self.user = User.objects.create_user(username='reviewer', email='reviewer@example.com', password='strongpass123')
		self.restaurant = Restaurant.objects.create(
			name='Review Place',
			description='desc',
			address='addr',
			phone='+996700000004',
			cuisine_type='Asian',
			price_range='$$',
			opening_time=timezone.datetime.strptime('09:00', '%H:%M').time(),
			closing_time=timezone.datetime.strptime('22:00', '%H:%M').time(),
		)

	def authenticate(self):
		response = self.client.post('/api/auth/login/', {'username': 'reviewer', 'password': 'strongpass123'}, format='json')
		self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

	def test_authenticated_user_can_create_review(self):
		self.authenticate()
		response = self.client.post(
			'/api/reviews/',
			{'restaurant': self.restaurant.id, 'rating': 5, 'comment': 'Отличное место'},
			format='json',
		)
		self.assertEqual(response.status_code, status.HTTP_201_CREATED)
		self.assertEqual(Review.objects.filter(restaurant=self.restaurant, user=self.user).count(), 1)

	def test_user_cannot_create_duplicate_review(self):
		self.authenticate()
		Review.objects.create(restaurant=self.restaurant, user=self.user, rating=5, comment='first')
		response = self.client.post(
			'/api/reviews/',
			{'restaurant': self.restaurant.id, 'rating': 4, 'comment': 'second'},
			format='json',
		)
		self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

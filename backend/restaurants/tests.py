from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Restaurant

User = get_user_model()


class RestaurantsApiTests(APITestCase):
	def setUp(self):
		self.user = User.objects.create_user(username='user1', email='user1@example.com', password='strongpass123')
		self.admin = User.objects.create_user(
			username='admin1',
			email='admin1@example.com',
			password='strongpass123',
			role='admin',
			is_staff=True,
		)
		Restaurant.objects.create(
			name='Public Restaurant',
			description='desc',
			address='addr',
			phone='+996700000001',
			cuisine_type='Asian',
			price_range='$$',
			opening_time=timezone.datetime.strptime('09:00', '%H:%M').time(),
			closing_time=timezone.datetime.strptime('22:00', '%H:%M').time(),
		)

	def login(self, username: str, password: str):
		response = self.client.post('/api/auth/login/', {'username': username, 'password': password}, format='json')
		self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

	def test_list_restaurants_is_public(self):
		response = self.client.get('/api/restaurants/')
		self.assertEqual(response.status_code, status.HTTP_200_OK)
		self.assertGreaterEqual(response.data['count'], 1)

	def test_non_admin_cannot_create_restaurant(self):
		self.login('user1', 'strongpass123')
		payload = {
			'name': 'New Place',
			'description': 'desc',
			'address': 'addr',
			'phone': '+996700000002',
			'cuisine_type': 'Asian',
			'price_range': '$$',
			'opening_time': '09:00',
			'closing_time': '21:00',
			'latitude': 41.428,
			'longitude': 75.992,
			'popularity': 50,
		}
		response = self.client.post('/api/restaurants/', payload, format='json')
		self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

	def test_admin_can_create_restaurant(self):
		self.login('admin1', 'strongpass123')
		payload = {
			'name': 'Admin Place',
			'description': 'desc',
			'address': 'addr',
			'phone': '+996700000003',
			'cuisine_type': 'Asian',
			'price_range': '$$',
			'opening_time': '09:00',
			'closing_time': '21:00',
			'latitude': 41.428,
			'longitude': 75.992,
			'popularity': 50,
		}
		response = self.client.post('/api/restaurants/', payload, format='json')
		self.assertEqual(response.status_code, status.HTTP_201_CREATED)

from django.contrib.auth import get_user_model
from django.utils import timezone
from restaurants.models import Restaurant
from rest_framework import status
from rest_framework.test import APITestCase

User = get_user_model()


class AuthAndFavoritesTests(APITestCase):
	def setUp(self):
		self.user = User.objects.create_user(username='testuser', email='test@example.com', password='strongpass123')
		self.restaurant = Restaurant.objects.create(
			name='Test Restaurant',
			description='desc',
			address='addr',
			phone='+996700000000',
			cuisine_type='Asian',
			price_range='$$',
			opening_time=timezone.datetime.strptime('09:00', '%H:%M').time(),
			closing_time=timezone.datetime.strptime('22:00', '%H:%M').time(),
		)

	def authenticate(self):
		response = self.client.post('/api/auth/login/', {'username': 'testuser', 'password': 'strongpass123'}, format='json')
		self.assertEqual(response.status_code, status.HTTP_200_OK)
		self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")

	def test_register(self):
		payload = {'username': 'newuser', 'email': 'new@example.com', 'password': 'strongpass123'}
		response = self.client.post('/api/auth/register/', payload, format='json')
		self.assertEqual(response.status_code, status.HTTP_201_CREATED)
		self.assertTrue(User.objects.filter(username='newuser').exists())

	def test_user_me(self):
		self.authenticate()
		response = self.client.get('/api/auth/user/')
		self.assertEqual(response.status_code, status.HTTP_200_OK)
		self.assertEqual(response.data['username'], 'testuser')

	def test_favorites_create_and_delete(self):
		self.authenticate()
		create_response = self.client.post('/api/auth/favorites/', {'restaurant': self.restaurant.id}, format='json')
		self.assertEqual(create_response.status_code, status.HTTP_201_CREATED)

		delete_response = self.client.delete(f'/api/auth/favorites/{self.restaurant.slug}/')
		self.assertEqual(delete_response.status_code, status.HTTP_204_NO_CONTENT)

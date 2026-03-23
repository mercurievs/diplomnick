from django.db.models import Avg, Count
from restaurants.models import Restaurant
from rest_framework import serializers

from .models import Review


class ReviewReadSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Review
        fields = ('id', 'restaurant', 'user', 'rating', 'comment', 'created_at')


class ReviewCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ('id', 'restaurant', 'rating', 'comment', 'created_at')
        read_only_fields = ('id', 'created_at')

    def create(self, validated_data):
        review = Review.objects.create(user=self.context['request'].user, **validated_data)

        restaurant = Restaurant.objects.get(id=review.restaurant_id)
        summary = Review.objects.filter(restaurant=restaurant).aggregate(avg=Avg('rating'), total=Count('id'))
        restaurant.rating = round(float(summary['avg'] or 0), 2)
        restaurant.total_reviews = int(summary['total'] or 0)
        restaurant.save(update_fields=['rating', 'total_reviews', 'updated_at'])

        return review

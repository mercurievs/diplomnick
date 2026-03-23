from reviews.models import Review
from reviews.serializers import ReviewReadSerializer
from rest_framework import serializers

from .models import Restaurant


class RestaurantListSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = (
            'id',
            'slug',
            'name',
            'description',
            'address',
            'phone',
            'email',
            'website',
            'image_url',
            'cuisine_type',
            'price_range',
            'rating',
            'total_reviews',
            'popularity',
            'opening_time',
            'closing_time',
            'latitude',
            'longitude',
            'image_url',
            'created_at',
            'updated_at',
        )

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return obj.image_url or None


class RestaurantDetailSerializer(RestaurantListSerializer):
    reviews = serializers.SerializerMethodField()

    class Meta(RestaurantListSerializer.Meta):
        fields = RestaurantListSerializer.Meta.fields + ('reviews',)

    def get_reviews(self, obj):
        reviews = Review.objects.filter(restaurant=obj).select_related('user')
        return ReviewReadSerializer(reviews, many=True).data


class RestaurantWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = (
            'id',
            'name',
            'description',
            'address',
            'phone',
            'email',
            'website',
            'image_url',
            'cuisine_type',
            'price_range',
            'opening_time',
            'closing_time',
            'image',
            'latitude',
            'longitude',
            'popularity',
        )

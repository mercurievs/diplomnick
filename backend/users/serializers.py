from django.contrib.auth import get_user_model
from restaurants.models import Restaurant
from rest_framework import serializers

from .models import Favorite

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'role', 'position')


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def validate_username(self, value: str):
        username = value.strip()
        if not username:
            raise serializers.ValidationError('Имя пользователя не может быть пустым.')
        if User.objects.filter(username__iexact=username).exists():
            raise serializers.ValidationError('Пользователь с таким именем уже существует.')
        return username

    def validate_email(self, value: str):
        email = value.strip().lower()
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError('Пользователь с таким email уже зарегистрирован.')
        return email

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class AdminUserListSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'role', 'position', 'is_staff', 'is_superuser', 'is_active', 'date_joined')


class AdminUserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'role', 'position', 'is_staff', 'is_superuser', 'is_active')

    def validate(self, attrs):
        request_user = self.context['request'].user
        role = attrs.get('role', User.Role.USER)
        if role == User.Role.SUPER_ADMIN and request_user.role != User.Role.SUPER_ADMIN and not request_user.is_superuser:
            raise serializers.ValidationError('Только super_admin может создавать super_admin аккаунты.')
        return attrs

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User.objects.create_user(password=password, **validated_data)
        return user


class AdminUserUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('role', 'position', 'is_staff', 'is_superuser', 'is_active')

    def validate(self, attrs):
        request_user = self.context['request'].user
        target_user = self.instance
        new_role = attrs.get('role', target_user.role)

        if new_role == User.Role.SUPER_ADMIN and request_user.role != User.Role.SUPER_ADMIN and not request_user.is_superuser:
            raise serializers.ValidationError('Только super_admin может назначать роль super_admin.')

        if target_user.is_superuser and request_user.role != User.Role.SUPER_ADMIN and not request_user.is_superuser:
            raise serializers.ValidationError('Изменять superuser может только super_admin.')

        return attrs


class FavoriteSerializer(serializers.ModelSerializer):
    restaurant_slug = serializers.CharField(source='restaurant.slug', read_only=True)
    restaurant_name = serializers.CharField(source='restaurant.name', read_only=True)

    class Meta:
        model = Favorite
        fields = ('id', 'restaurant', 'restaurant_slug', 'restaurant_name', 'created_at')
        read_only_fields = ('id', 'created_at')

    def validate_restaurant(self, value: Restaurant):
        if not value:
            raise serializers.ValidationError('Заведение не найдено.')
        return value

    def create(self, validated_data):
        favorite, _ = Favorite.objects.get_or_create(
            user=self.context['request'].user,
            restaurant=validated_data['restaurant'],
        )
        return favorite

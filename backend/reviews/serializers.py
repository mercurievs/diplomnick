from datetime import timedelta

from django.utils import timezone
from rest_framework import serializers

from .models import Review
from .services import recalc_restaurant_rating


class ReviewReadSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)
    moderation_status = serializers.CharField(read_only=True)

    class Meta:
        model = Review
        fields = ('id', 'restaurant', 'user', 'rating', 'comment', 'moderation_status', 'created_at')


class ReviewCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ('id', 'restaurant', 'rating', 'comment', 'created_at')
        read_only_fields = ('id', 'created_at')

    def validate(self, attrs):
        user = self.context['request'].user
        restaurant = attrs['restaurant']
        comment = attrs.get('comment', '').strip()

        if Review.objects.filter(user=user, restaurant=restaurant).exists():
            raise serializers.ValidationError('Вы уже оставляли отзыв для этого заведения.')

        if len(comment) < 10:
            raise serializers.ValidationError('Комментарий слишком короткий. Минимум 10 символов.')

        normalized_comment = ' '.join(comment.lower().split())
        one_day_ago = timezone.now() - timedelta(days=1)
        has_recent_duplicate = Review.objects.filter(
            user=user,
            created_at__gte=one_day_ago,
            comment__iexact=normalized_comment,
        ).exists()
        if has_recent_duplicate:
            raise serializers.ValidationError('Похожий отзыв уже отправлен недавно. Попробуйте позже.')

        attrs['comment'] = comment
        return attrs

    def create(self, validated_data):
        return Review.objects.create(user=self.context['request'].user, **validated_data)


class ReviewModerationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ('moderation_status', 'moderation_note')

    def validate_moderation_status(self, value: str):
        if value not in (
            Review.ModerationStatus.APPROVED,
            Review.ModerationStatus.REJECTED,
        ):
            raise serializers.ValidationError('Доступны только статусы approved и rejected.')
        return value

    def update(self, instance: Review, validated_data):
        request = self.context['request']
        instance.moderation_status = validated_data['moderation_status']
        instance.moderation_note = validated_data.get('moderation_note', '')
        instance.moderated_by = request.user
        from django.utils import timezone

        instance.moderated_at = timezone.now()
        instance.save(update_fields=['moderation_status', 'moderation_note', 'moderated_by', 'moderated_at'])

        recalc_restaurant_rating(instance.restaurant_id)
        return instance

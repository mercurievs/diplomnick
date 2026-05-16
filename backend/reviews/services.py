from django.db.models import Avg, Count
from restaurants.models import Restaurant

from .models import Review


def recalc_restaurant_rating(restaurant_id: int) -> None:
    summary = Review.objects.filter(
        restaurant_id=restaurant_id,
        moderation_status=Review.ModerationStatus.APPROVED,
    ).aggregate(avg=Avg('rating'), total=Count('id'))

    Restaurant.objects.filter(id=restaurant_id).update(
        rating=round(float(summary['avg'] or 0), 2),
        total_reviews=int(summary['total'] or 0),
    )

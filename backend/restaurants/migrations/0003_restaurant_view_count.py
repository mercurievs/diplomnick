from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('restaurants', '0002_restaurant_image_url'),
    ]

    operations = [
        migrations.AddField(
            model_name='restaurant',
            name='view_count',
            field=models.PositiveIntegerField(default=0),
        ),
    ]

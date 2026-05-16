from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('users', '0002_favorite'),
    ]

    operations = [
        migrations.AddField(
            model_name='user',
            name='position',
            field=models.CharField(blank=True, max_length=120),
        ),
        migrations.AlterField(
            model_name='user',
            name='role',
            field=models.CharField(
                choices=[
                    ('user', 'User'),
                    ('moderator', 'Moderator'),
                    ('analyst', 'Analyst'),
                    ('admin', 'Admin'),
                    ('super_admin', 'Super Admin'),
                ],
                default='user',
                max_length=20,
            ),
        ),
    ]

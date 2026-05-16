import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

User = get_user_model()


class Command(BaseCommand):
    help = 'Creates default super/admin/staff accounts with positions.'

    def handle(self, *args, **options):
        self._ensure_account(
            username='superadmin',
            email='superadmin@naryn-eats.local',
            password=os.getenv('SEED_SUPERADMIN_PASSWORD', 'SuperAdmin123!'),
            role=User.Role.SUPER_ADMIN,
            position='Chief System Administrator',
            is_staff=True,
            is_superuser=True,
        )
        self._ensure_account(
            username='admin',
            email='admin@naryn-eats.local',
            password=os.getenv('SEED_ADMIN_PASSWORD', 'Admin12345!'),
            role=User.Role.ADMIN,
            position='Platform Administrator',
            is_staff=True,
            is_superuser=False,
        )
        self._ensure_account(
            username='moderator',
            email='moderator@naryn-eats.local',
            password=os.getenv('SEED_MODERATOR_PASSWORD', 'Moderator123!'),
            role=User.Role.MODERATOR,
            position='Content Moderator',
            is_staff=True,
            is_superuser=False,
        )
        self._ensure_account(
            username='analyst',
            email='analyst@naryn-eats.local',
            password=os.getenv('SEED_ANALYST_PASSWORD', 'Analyst123!'),
            role=User.Role.ANALYST,
            position='Product Analyst',
            is_staff=True,
            is_superuser=False,
        )

    def _ensure_account(self, username, email, password, role, position, is_staff, is_superuser):
        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                'email': email,
                'role': role,
                'position': position,
                'is_staff': is_staff,
                'is_superuser': is_superuser,
                'is_active': True,
            },
        )
        if created:
            user.set_password(password)
            user.save(update_fields=['password'])
            self.stdout.write(self.style.SUCCESS(f'Created: {username} ({role})'))
            return

        updated = False
        if user.email != email:
            user.email = email
            updated = True
        if user.role != role:
            user.role = role
            updated = True
        if user.position != position:
            user.position = position
            updated = True
        if user.is_staff != is_staff:
            user.is_staff = is_staff
            updated = True
        if user.is_superuser != is_superuser:
            user.is_superuser = is_superuser
            updated = True
        if not user.is_active:
            user.is_active = True
            updated = True

        if updated:
            user.save(update_fields=['email', 'role', 'position', 'is_staff', 'is_superuser', 'is_active'])
            self.stdout.write(self.style.WARNING(f'Updated: {username} ({role})'))
        else:
            self.stdout.write(f'Exists: {username} ({role})')

# Naryn Eats Platform

Интерактивный production-ready каталог кафе и ресторанов Нарына:

- Frontend: Next.js 16 + React + TypeScript + TailwindCSS + Leaflet
- Backend: Django 5 + DRF + PostgreSQL + JWT

## 1) Backend (Django + PostgreSQL)

### Установка

```bash
cd backend
pip install -r requirements.txt
```

### Переменные окружения

Скопируйте `backend/.env.example` в `.env` и задайте PostgreSQL-параметры.

Ключевые переменные:

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_HOST`
- `POSTGRES_PORT`
- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`

Для локальной проверки без PostgreSQL:

- `USE_SQLITE=True`

### Миграции и запуск

```bash
cd backend
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8000
```

### Основные API

- `GET /api/restaurants/`
- `GET /api/restaurants/{id}/`
- `POST /api/restaurants/` (admin)
- `PUT /api/restaurants/{id}/` (admin)
- `DELETE /api/restaurants/{id}/` (admin)
- `GET /api/reviews/`
- `POST /api/reviews/` (auth)
- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `GET /api/auth/user/`

### Admin

- `http://localhost:8000/admin/`

## 2) Frontend (Next.js)

### Установка

```bash
npm install
```

### Переменные окружения

Скопируйте `.env.local.example` в `.env.local`.

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Запуск

```bash
npm run dev
```

## 3) Проверка качества

```bash
npm run lint
npm run build
```

Backend проверка:

```bash
cd backend
python manage.py check
```

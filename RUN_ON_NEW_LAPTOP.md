# Запуск проекта на ноутбуке

Эта инструкция для проекта **Naryn Eats** (Next.js + Django).

## 1. Что нужно установить заранее

- Git
- Node.js LTS (рекомендуется 20+)
- Python 3.12+
- (Опционально) PostgreSQL, если хотите запускать backend не на SQLite

Проверьте версии:

```bash
node -v
npm -v
python --version
```

## 2. Перенос проекта

Можно передать проект двумя способами:

1. Через Git (рекомендуется):

```bash
git clone <URL_ВАШЕГО_РЕПО>
cd Sanjar
```

1. Через архив: распакуйте папку проекта и откройте ее в VS Code.

## 3. Настройка Frontend (Next.js)

Из корня проекта:

```bash
npm install
```

Создайте файл окружения:

- скопируйте `.env.local.example` в `.env.local`

Содержимое `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## 4. Настройка Backend (Django)

Перейдите в папку backend:

```bash
cd backend
```

Создайте и активируйте виртуальное окружение:

### Windows (PowerShell)

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### macOS/Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Установите зависимости:

```bash
pip install -r requirements.txt
```

Создайте backend env:

- скопируйте `.env.example` в `.env`

### Быстрый и надежный локальный запуск (рекомендуется)

В файле `.env` добавьте:

```env
USE_SQLITE=True
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

Примените миграции:

```bash
python manage.py migrate
```

(Опционально) создать администратора:

```bash
python manage.py createsuperuser
```

## 5. Запуск проекта

Откройте **два терминала**.

### Терминал 1: backend

```bash
cd backend
# если окружение не активно, активируйте его
python manage.py runserver 8000
```

### Терминал 2: frontend

```bash
# из корня проекта
npm run dev
```

## 6. Проверка

- Frontend: <http://localhost:3000>
- Backend API: <http://localhost:8000/api/restaurants/>
- Django admin: <http://localhost:8000/admin/>

Если `api/restaurants` открывается и возвращает JSON, backend работает корректно.

## 7. Частые проблемы и решения

### 1) Frontend пишет, что не удалось загрузить данные

Проверьте:

- backend действительно запущен на `8000`
- в `.env.local` стоит `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`
- после изменения `.env.local` перезапустите `npm run dev`

### 2) Ошибка подключения к PostgreSQL

Для локальной разработки используйте SQLite:

```env
USE_SQLITE=True
```

### 3) Ошибки установки Python-пакетов

Убедитесь, что активировано виртуальное окружение перед `pip install`.

## 8. Команды быстрой проверки

### Frontend

```bash
npm run lint
npm run build
```

### Backend

```bash
cd backend
python manage.py check
```

---

Если запускаете backend через PostgreSQL, заполните все переменные в `.env`:

- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_HOST`
- `POSTGRES_PORT`
- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`

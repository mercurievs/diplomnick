# RUN_ON_NEW_LAPTOP

Рабочая инструкция для запуска проекта Naryn Eats на другом ноутбуке.

Стек:

- Frontend: Next.js
- Backend: Django

## 1. Что установить

- Git
- Node.js LTS (рекомендуется 20+)
- Python 3.12+

Проверка:

```powershell
node -v
npm -v
python --version
```

## 2. Получить проект

Вариант через Git:

```powershell
git clone https://github.com/mercurievs/diplomnick.git
cd diplomnick
```

Если проект передан архивом, просто распакуйте и откройте папку проекта в VS Code.

## 3. Настроить Frontend

В корне проекта:

```powershell
npm install
Copy-Item .env.local.example .env.local
```

Проверьте, что в `.env.local` есть:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## 4. Настроить Backend (рекомендуемый локальный режим: SQLite)

```powershell
cd backend
py -3 -m venv .venv
```

Активируйте окружение:

```powershell
.\.venv\Scripts\Activate.ps1
```

Если PowerShell блокирует активацию:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

Установите зависимости и создайте `.env`:

```powershell
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Откройте файл `.env` и убедитесь, что указано:

```env
USE_SQLITE=True
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

Примените миграции:

```powershell
python manage.py migrate
```

Опционально создать администратора:

```powershell
python manage.py createsuperuser
```

## 5. Запуск проекта

Нужно 2 терминала.

Терминал 1 (backend):

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py runserver 8000
```

Терминал 2 (frontend, из корня проекта):

```powershell
npm run dev
```

## 6. Проверка, что все поднялось

- Frontend: <http://localhost:3000>
- Backend API: <http://localhost:8000/api/restaurants/>
- Django admin: <http://localhost:8000/admin/>

Быстрая проверка API в PowerShell:

```powershell
Invoke-WebRequest http://localhost:8000/api/restaurants/ | Select-Object StatusCode
```

Ожидается `StatusCode: 200`.

## 7. Частые проблемы

1. На фронте ошибка загрузки данных

- Проверьте, что backend запущен на порту 8000.
- Проверьте `.env.local` (должен быть `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`).
- После изменений `.env.local` перезапустите `npm run dev`.

1. Ошибка PostgreSQL

- Для локального запуска используйте SQLite (`USE_SQLITE=True`).

1. `pip` ставит пакеты не в то окружение

- Всегда активируйте `.venv` перед `pip install`.

## 8. Дополнительная проверка качества

Frontend:

```powershell
npm run lint
npm run build
```

Backend:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py check
```

## 9. Если нужен PostgreSQL вместо SQLite

В `backend/.env` заполните:

- POSTGRES_DB
- POSTGRES_USER
- POSTGRES_PASSWORD
- POSTGRES_HOST
- POSTGRES_PORT
- DJANGO_SECRET_KEY
- DJANGO_DEBUG

И выключите SQLite:

```env
USE_SQLITE=False
```

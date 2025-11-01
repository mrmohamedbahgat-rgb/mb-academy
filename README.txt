MB Edu smart Academy - Starter Scaffold
======================================

What's included:
- frontend/  -> Minimal Next.js app (pages, components, locales for en/ar)
- backend/   -> Minimal Django skeleton with a simple API endpoint (api/courses)
- docker-compose.yml -> PostgreSQL service (optional)
- design/ -> simple SVG mockups
- README (this file)

Quick start (recommended for beginners)
---------------------------------------
1) Download and unzip the package.
2) FRONTEND:
   - cd frontend
   - Install Node.js (v18+), then run:
     npm install
     npm run dev
   - Open http://localhost:3000

3) BACKEND (simple local dev using sqlite):
   - cd backend
   - Create a Python venv:
     python -m venv .venv
     # Windows: .\.venv\Scripts\Activate.ps1
     # mac/linux: source .venv/bin/activate
   - Install Django & DRF:
     pip install django djangorestframework
   - Run migrations and server:
     python manage.py migrate
     python manage.py runserver 8000
   - Visit http://127.0.0.1:8000/api/courses/ to see sample data.

Notes about production / internet connection:
- The scaffold's backend runs locally by default. To make the backend accessible from other devices (e.g. your phone), run the backend on your machine and use your machine's LAN IP (e.g. http://192.168.1.5:8000) in the mobile app.
- To deploy to the internet, you can host the frontend on Vercel and backend on Render/AWS/DigitalOcean. I can help deploy when you're ready.

Next steps I can do for you (choose any):
- Provide a ready Dockerfile and full Docker-based setup for production.
- Hook authentication (JWT) and example login/register endpoints.
- Add instructor dashboard pages and more UI pages.
- Prepare Play Store / App Store build for the Flutter mobile app.

If you want immediate help running these on your computer, say 'خطوة-بخطوة' and I'll walk you through the setup commands.

# TransPartes - Proyecto completo (backend + frontend)

## Requisitos
- Node.js >= 18
- npm
- MongoDB (local o Atlas)

## Setup Backend
1. cd backend
2. npm install
3. cp .env.example .env  # editar MONGO_URI y JWT_SECRET
4. npm run seed  # crea usuarios de prueba y productos
5. npm run dev  # o npm start

Usuarios creados por seed:
- admin@transpartes.local / admin123
- cliente@transpartes.local / cliente123

## Setup Frontend
1. cd frontend
2. npm install
3. npm run dev
4. Abrir la URL que muestre Vite (ej: http://localhost:5173)

## Flujo de prueba
1. Ejecuta backend y frontend.
2. Accede al frontend y revisa catálogo.
3. Agrega productos al carrito, registrate o inicia sesión como cliente.
4. Finaliza compra en Checkout (pago simulado).
5. Como admin, revisa pedidos en /admin/orders y cambia su estado.


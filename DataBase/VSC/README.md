# PROYECTO EN REACT SISTEMA DE INVENTARIO
Elaborado con React + BOotstrap y MySQL

EL sistema de inventario contara con inicio de sesion con base de datos en MySQL con contraseña encriptada y JWT

El dashboar contara con gestion CRUD de **Usuarios, categorias, subcategorias, productos** usando datos simulados en JavaScript

## Stack Usado
Frontend = react 19 + vite + Bootstrap 5 + react Router
Backend (solo para login) = node.js + express + jwt
Base de datos = MySQL (XAMPP) + gimnasio_db
Encriptacion de contraseña = bcrypt (bcryptjs)
Gestiones = Usuario, categorias, subcategorias, productos / datos simulados en JS (useStage + localStorege)
Automatixacion npm scripts + concurrently

Pre Requisitos
 # 1
 instalar node.js verificar desde cmd con "node -v"

 # 2
 Tener XAMPP intalado con MySQL en puerto 3306

 # 3
 Tener un medidor de codigo


 # Conocimientos previos
 **Componente**
 La pantalla se divide en piezas pequeñas y reutilizables
 (Un boton, una tabla, un formulario, un menu) cada componente es una funcion de JavaScript que devuelve lo que tiene que mpstrar
 **JSX** una sintaxis que permite escribir algo parecido a html dentro de JavaScript por eso los archivos terminan con extension .jsx, ejemplo:

```jsx
funtion Saludo () {
    return <h1 className="text-primary">Hola, React</h1>
}

```
- ** Estado (stage)** cada componente puede guardar datos que cambian por ejemplo, lo que el usuario escribe en un input, cuando el estado cambia React vuelve a dibujar automaticamente
solo lo necesario sin recargar la pagina

**SPA** la aplicacion se carga una sola vez en el navegador y luego cambia de pagina sin recargar para esto usamos `react-router-dom`

React solo se encarga de la interfaz grafica para el resto utilizaremos:
**vite** para crear y correr el proyecto
**Bootstrap** par los estilos
**axios** para hablar entre frontend y backend
**react-router-dom** para las rutas

# Pasos para crear el proyecto
- 1 verifique que tengas node.js (node -v)cmd
- 2 Desde la raiz del proyecto crea el proyecto con react y vite
`npm create vite@latest frontend -- --template react`
- 3 Entre a la carpeta frontend con `cd frontend` e instale npm `npm install`
- 4 instale las librerias: `npm install bootstrap bootstrap-icons react-router-dom axios`
- 5  empaquetador optimiza y junta todo el css en un solo archivo al hacer `npm run build`
- 6 Para preparar el backend, entra a `DataBase/VSC/backend` y ejecuta `npm install`.
- 7 En phpMyAdmin, crea una base de datos llamada `gimnasio_db` e importa `backend/database/gimnasio_db.sql`.
- 8 En `backend`, copia `.env.example` como `.env` y ajusta sus valores si tu configuración de MySQL es distinta. En PowerShell:
  `Copy-Item .env.example .env`
- 9 Inicia el backend desde `backend` con `npm run dev` (usa el puerto 4000 por defecto).
- 10 En otra terminal, entra a `DataBase/VSC/frontend`, ejecuta `npm install` y luego `npm run dev`.

El backend carga su conexión a MySQL desde `src/config/db.js`. Las variables `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` y `DB_NAME` se configuran en `backend/.env`.
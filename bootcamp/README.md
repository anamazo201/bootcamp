# Bootcamp — Guía para las semanas 02 y 03

Este README contiene instrucciones paso a paso para completar la Semana 02 (ya corregida) y para trabajar la Semana 03 (estructura base creada). Sigue las instrucciones exactamente en el orden indicado.

---

## Antes de empezar (pre-requisitos)
- Tener Node.js (>=16) instalado y `pnpm` configurado.
- Tener Android Studio + AVD o Expo Go en tu móvil si vas a ejecutar en dispositivo/emulador.
- Estás en la raíz del proyecto `C:\Users\mazoa\bc-reactive-working\semana-work`.

Comandos básicos:
```powershell
pnpm install
npx expo start -c
# o
pnpm start -- --clear
```

---

## Semana 02 (estado actual)
He revisado y corregido los problemas principales de la carpeta `bootcamp/semana-02/src`:
- Correcciones de imports en `App.tsx` y componentes de navegación.
- Añadidas pantallas mínimas faltantes: `SettingsScreen`, `Settings` (alias) si hacía falta.
- Ajustes de tipado para evitar errores de uso de la misma pantalla en Stack/Drawer.

Cómo ejecutar y verificar Semana 02:
1. Asegúrate de instalar dependencias y arrancar Expo:
```powershell
pnpm install
npx expo start -c
```
2. Si quieres ejecutar la app que está en `bootcamp/semana-02/src/App.tsx` como app principal, reemplaza temporalmente el import en el App raíz (ver nota abajo).

Nota: La aplicación de Expo usa `./App.tsx` (raíz) como punto de entrada. Para probar la semana-02 como la app principal reemplaza momentáneamente el contenido de `./App.tsx` por:
```tsx
import App from './bootcamp/semana-02/src/App';
export default App;
```
Vuelve a revertir antes de subir cambios (o crea una rama de trabajo).

Checks para confirmar que la semana 02 funciona:
- Al abrir en Expo deberías ver la navegación Drawer con Home y Profile.
- Desde Home → navegar a Profile, Settings y a HomeList/HomeDetail.

---

## Semana 03 (estructura creada)
He agregado una estructura base funcional en `bootcamp/semana-03/src` para que puedas comenzar a trabajarla. Archivos creados (básico):
- `src/App.tsx` — entry local para la semana 3
- `src/navigation/DrawerNavigator.tsx` — Drawer principal
- `src/navigation/HomeStack.tsx` — Stack para Home (HomeList, HomeDetail)
- `src/screens/*` — `HomeList`, `HomeDetail`, `ProfileScreen`, `SettingsScreen`

### Pasos recomendados para desarrollar Semana 03 (guía detallada)
1. Ejecutar dependencias e iniciar el servidor:
```powershell
pnpm install
npx expo start -c
```
2. Para probar la semana 03 como app principal (temporal):
```tsx
// reemplaza temporalmente en ./App.tsx (raíz)
import App from './bootcamp/semana-03/src/App';
export default App;
```
3. Casos de trabajo que generalmente componen la semana:
- Implementar la UI de `HomeList` con una FlatList o secciones dinámicas.
- Añadir navegación paramétrica: `HomeList` → `HomeDetail` con `id` y validar en `HomeDetail`.
- Crear un formulario de edición/creación (Profile o Settings) y conectar estado local.
- Añadir validaciones y navegación condicional.
- Escribir tests (opcional) para componentes clave.

### Verificaciones mínimas (al finalizar la semana 03):
- Navegar por Drawer → Home → Lista → Detalle (param recibido y mostrado).
- Profile recibe parámetros (por ejemplo userId) y los muestra.
- Settings accesible desde el Drawer o la navegación secundaria.

---

## Buenas prácticas y consejos
- Trabaja en ramas: `git checkout -b semana-03/nombre-de-tu-tarea`.
- Haz commits pequeños y frecuentes.
- Si cambias el App raíz, recuerda revertir o documentar el cambio en tu branch.

---

Si quieres que configure `./App.tsx` automáticamente para que la app arranque con `bootcamp/semana-03/src/App.tsx`, dímelo y lo preparo (haré un backup del App original). También puedo añadir ejemplos concretos de ejercicios/resuelto para semana 03.

¿Deseas que prepare ejemplos resueltos para cada ejercicio de la Semana 03 o prefieres la plantilla vacía para implementarlos tú solo?
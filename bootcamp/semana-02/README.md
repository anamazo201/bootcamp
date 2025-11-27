# Semana 02 — Guía paso a paso (detalle)

Esta guía te llevará, paso a paso, por las tareas típicas de la Semana 02 para que tengas un entregable funcional.

## Objetivo de la semana 02
- Implementar navegación básica (Stack, BottomTab o Drawer), pasar parámetros entre pantallas y mostrar pantallas simples.

## Archivos que ya tienes (importante)
- `bootcamp/semana-02/src/App.tsx` — debe apuntar al `DrawerNavigator` o al `RootNavigator`.
- `bootcamp/semana-02/src/navigation/*` — `DrawerNavigator.tsx`, `HomeStack.tsx`, `AppNavigation.tsx`, `RootNavigator.tsx`.
- `bootcamp/semana-02/src/screens/*` — `HomeScreen.tsx`, `ProfileScreen.tsx`, `HomeList.tsx`, `HomeDetail.tsx`, `Settings.tsx`, `SettingsScreen.tsx`.

## Paso a paso — Tareas e implementación
1. Verificar que la app se ejecuta y navegar entre pantallas.
   - `pnpm install` → `npx expo start -c`
   - Verifica que en drawer/tab/stack aparecen Home, Profile y Settings.
2. Asegurar navegación paramétrica desde `Home` a `Profile`:
   - En `HomeScreen.tsx` debe haber un `Button` que haga `navigation.navigate('Profile', { userId: '42' })`.
   - En `ProfileScreen.tsx` recupera `route.params?.userId` y muestra el valor.
3. Implementar `HomeList` → `HomeDetail` con parámetro `id`:
   - `HomeList` debe navegar a `HomeDetail` con `navigation.navigate('HomeDetail', { id: '42' })`.
   - `HomeDetail` debe leer `route.params.id` y mostrarlo.
4. Añadir una pantalla de `Settings` que se pueda abrir desde el Drawer o desde `Home`.
5. Probar cambios y limpiar warnings/errores de TypeScript.

## Checklist de aceptación (qué debe funcionar)
- [ ] Al abrir la app se ve el `Drawer` con `Home` y `Profile`.
- [ ] Desde `Home` → `Profile` con `userId` y ver el valor en Profile.
- [ ] Desde `HomeList` → `HomeDetail` con `id` y ver el valor en HomeDetail.
- [ ] `Settings` accesible desde la navegación.

## Consejos y errores comunes
- Si TypeScript marca imports que no existen, revisa rutas relativas (../navigation vs ./navigation).
- Si la app no arranca, reinicia el bundler con `npx expo start -c`.

---

Si quieres, puedo implementar ejemplos resueltos para cada paso (crearlos bajo `semana-02/solutions/`) y dejar tests básicos; dime si quieres esos ejemplos ya listos.
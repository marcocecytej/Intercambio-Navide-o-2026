# Christmas Wishlist 2026

Aplicación familiar para publicar un catálogo de tres opciones de regalo por participante.

## Configuración local
1. Instala Node.js 20 o superior.
2. Ejecuta `npm install`.
3. Copia `.env.example` a `.env.local`.
4. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` con los datos de tu proyecto Supabase.
5. Ejecuta `npm run dev`.

## Importante antes de publicar
La función SQL inicial `save_my_wishlist` permite que la primera persona que registre un nombre establezca su código. No abras el registro público hasta reemplazar ese flujo por invitaciones/códigos preasignados y probar las políticas de seguridad. La clave publishable puede utilizarse en el navegador; nunca pongas una secret/service_role key en variables `NEXT_PUBLIC_` ni en el repositorio.

# Artículos del blog

Cada artículo tiene su `.md` (contenido) y un `.json` listo para `POST /api/blog/admin/create`.

## Publicar desde el panel de admin
Copia título, slug, extracto, etiquetas y el contenido del `.md` en la página Blog del admin.
**El slug debe coincidir exactamente**: el sitemap y los enlaces internos lo usan.

## Publicar con curl
```bash
TOKEN="tu_jwt_de_admin"
for f in doc/blog/*.json; do
  curl -sS -X POST "https://TU_BACKEND/api/blog/admin/create" \
    -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
    --data-binary @"$f"; echo
done
```

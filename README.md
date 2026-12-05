# portfolio-tahasemiakalin

Taha Semi Akalın — kişisel portfolyo sitesi.

| Dosya | Rol |
| --- | --- |
| `index.html` | Markup |
| `assets/css/styles.css` | Tüm stiller |
| `assets/js/app.js` | Tüm davranış (i18n, scroll animasyonları, etkileşimler) |

Yapı, tek dosyalık sürümden birebir bölünmüştür: CSS ve JS yeniden yazılmadı, olduğu gibi taşındı. `<head>` içindeki küçük boot/failsafe scripti ve SVG sprite bilinçli olarak dokümanda bırakıldı.

## Yerel önizleme

`index.html`'e çift tıklamak yeterli; alternatif olarak:

```bash
python -m http.server 8000
```

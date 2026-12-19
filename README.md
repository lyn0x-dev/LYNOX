# LYNOX — Portfolio

موقع شخصي بسيط (HTML + CSS + JS) بثيم موحّد أبيض/أسود مع وضع داكن. الدومين: `dev.lynox.org`

## الملفات
- `style.css` — كل الألوان والخطوط والتصميم (متغيرات الثيم في أول الملف).
- `app.js` — الثيم والتنقل والفلاتر ونموذج التواصل.
- `tools/build.py` — يولّد `index/projects/about/contact/404.html` و`sitemap.xml`.
- `og.png` — صورة معاينة الرابط (واتساب/تيليجرام/X).

## التعديل
عدّل النصوص والروابط في `tools/build.py` ثم شغّل:

```bash
python3 tools/build.py
```

وارفع الملفات الناتجة. الإيميل والروابط في أول `build.py`.

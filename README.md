# ahmadmhdyones.github.io

موقع GitHub Pages الشخصي. كل مشروع يعيش في مجلّد مستقلّ بأصوله الخاصة، فلا تتعارض المشاريع ولا تتشارك ملفّات.

## المشاريع

| المجلّد | الوصف | الرابط |
|---|---|---|
| [`birthday-ahmad-baroudi/`](birthday-ahmad-baroudi/) | صفحة عيد ميلاد أحمد البارودي — تصميم عربي ليلي، شموع تُطفأ بالنفخ، ذكريات، ودعوات (HTML/CSS/JS بلا مكتبات) | [/birthday-ahmad-baroudi/](https://ahmadmhdyones.github.io/birthday-ahmad-baroudi/) |
| [`mentoring/`](mentoring/) | مخطِّط جلسة الإرشاد المهني (45 دقيقة): يختار المتدرّب أهدافه ومواضيعه وينسخ خطّة جاهزة لنموذج الحجز (عربي/إنجليزي، ملف HTML واحد) | [/mentoring/](https://ahmadmhdyones.github.io/mentoring/) |

## البنية

```
.
├── .nojekyll                 ← يعطّل معالجة Jekyll لكل الموقع
├── robots.txt                ← يُقرأ من جذر النطاق فقط
├── README.md
├── birthday-ahmad-baroudi/   ← مشروع مكتفٍ بذاته
│   ├── index.html
│   ├── README.md             ← تعليمات هذا المشروع وتخصيصه
│   └── assets/{css,js,img,audio}
└── mentoring/                ← مخطِّط جلسة الإرشاد (ملف واحد)
    ├── index.html
    └── README.md
```

**جذر الموقع فارغ بلا قصد للعرض:** `https://ahmadmhdyones.github.io/` يُرجع صفحة 404 من GitHub.
الروابط الصالحة هي روابط المجلّدات أعلاه. لإضافة صفحة رئيسية لاحقًا، ضع `index.html` في الجذر.

## إضافة مشروع جديد

1. أنشئ مجلّدًا جديدًا في الجذر باسم واضح (أحرف صغيرة وشُرَط).
2. ضع فيه `index.html` وأصوله داخل `assets/`.
3. استخدم مسارات **نسبية** دائمًا (`assets/…` لا `/assets/…`) ليعمل المجلّد في أي مكان.
4. أضِف سطرًا في جدول المشاريع أعلاه.

> ⚠️ خوادم GitHub Pages تفرّق بين الأحرف الكبيرة والصغيرة، بخلاف macOS.
> `Assets/Photo.JPG` تعمل محليًا وتفشل بعد النشر — التزم بأحرف صغيرة في أسماء الملفّات.

# photo-portfolio

אתר תיק עבודות צילום סטטי (HTML/CSS/JS, עברית, מימין לשמאל).

- `index.html` — מבנה הדף: פתיח, גלריה, עליי, יצירת קשר.
- `styles.css` — העיצוב.
- `app.js` — רשימת התמונות (`PHOTOS`), פרטי הקשר (`CONTACT`), הגלריה, הלייטבוקס והטופס.
- `img/full` (2000px) ו-`img/thumb` (1000px) — התמונות המוקטנות.

## לעדכן פרטי קשר
ב-`app.js`, בראש הקובץ, למלא `whatsapp`, `email`, `instagram`. שדה ריק לא מוצג.
הטופס פותח וואטסאפ או מייל עם ההודעה מוכנה, בלי שרת.

## להוסיף תמונה
1. `sips -s format jpeg -s formatOptions 82 -Z 2000 SRC.jpg --out img/full/pN.jpg`
2. `sips -s format jpeg -s formatOptions 75 -Z 1000 SRC.jpg --out img/thumb/pN.jpg`
3. להוסיף שורה ל-`PHOTOS` ב-`app.js`.

## הרצה מקומית
`python3 -m http.server 8765` ואז http://localhost:8765

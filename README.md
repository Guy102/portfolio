# photo-portfolio

אתר תיק עבודות צילום סטטי (HTML/CSS/JS, עברית, מימין לשמאל).

- `index.html` — מבנה הדף: פתיח, גלריה, עליי, יצירת קשר.
- `styles.css` — העיצוב.
- `video/` — סרטונים דחוסים (`vN.mp4`) ותמונות שער (`vN.jpg`).
- `app.js` — רשימת התמונות (`PHOTOS`), הסרטונים (`VIDEOS`), פרטי הקשר (`CONTACT`), הגלריה (מציגה 9 תמונות ראשונות, 6 בטלפון; השאר נפתח בכפתור "לכל העבודות", אז הסדר ב-`PHOTOS` קובע מה רואים קודם) והלייטבוקס.
- `img/full` (2000px) ו-`img/thumb` (1000px) — התמונות המוקטנות.
- `img/wall` (420px) — עותקים קטנים לקיר התמונות התלת-ממדי בפתיח: עמודות שזזות למעלה ולמטה על משטח מוטה, ונוטות קצת אחרי העכבר. הקוד בראש `app.js` (`COLS`, `PER`) והעיצוב ב-`.wall` ב-`styles.css`.

## לעדכן פרטי קשר
ב-`app.js`, בראש הקובץ, למלא `whatsapp`, `email`, `instagram`. שדה ריק לא מוצג.

## להוסיף תמונה
1. `sips -s format jpeg -s formatOptions 82 -Z 2000 SRC.jpg --out img/full/pN.jpg`
2. `sips -s format jpeg -s formatOptions 75 -Z 1000 SRC.jpg --out img/thumb/pN.jpg`
3. `sips -s format jpeg -s formatOptions 70 -Z 420 SRC.jpg --out img/wall/pN.jpg` (לקיר שבפתיח)
4. להוסיף שורה ל-`PHOTOS` ב-`app.js`.

תמונה מתוך סרטון (כמו p37–p54, מהמסעדה, הבר והאירוע): `ffmpeg -nostdin -ss SEC -i SRC.mp4 -frames:v 1 -q:v 2 SRC.jpg`, ואז שלבים 1–4. לבחור פריים חד, בלי טשטוש תנועה.
חובה אחרי שלבים 1–3: `sips -e "/System/Library/ColorSync/Profiles/sRGB Profile.icc" img/*/pN.jpg`. ‏ffmpeg מצמיד לפריים פרופיל צבע של וידאו (BT.709), והדפדפן מבהיר לפיו את התמונה ומוחק את הגרייד. הפקודה מחליפה רק את התגית, לא את הפיקסלים.

## להוסיף סרטון
1. לדחוס ל-MP4 קטן עם תמונת שער (‏`-nostdin` חובה בלולאה, אחרת ffmpeg בולע את רשימת הקבצים):
   `ffmpeg -nostdin -i src.mov -vf "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)',fps=30" -c:v libx264 -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -dn -map_metadata -1 -movflags +faststart video/vN.mp4`
   (`-dn` מוריד את ערוץ הנתונים שייצוא מ-Resolve מוסיף. רק MP4 ‏H.264, בלי WebM: הוא מתנגן בכל דפדפן, והקוד טוען קובץ אחד לכל סרטון.)
   `ffmpeg -nostdin -ss 1 -i video/vN.mp4 -frames:v 1 -q:v 4 video/vN.jpg`
   תצוגה מקדימה לרצועה (קלה, בלי קול; האתר טוען אותה במקום המלא):
   `ffmpeg -t 8 -i video/vN.mp4 -an -vf "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)',fps=30" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart video/vN-p.mp4`
2. להוסיף שורה ל-`VIDEOS` ב-`app.js`. סרטון לרוחב מקבל `wide: true`.

הסרטונים מתנגנים בשקט רק כשהם על המסך. לחיצה פותחת חלון צפייה עם סאונד.

## הרצה מקומית
`python3 -m http.server 8765` ואז http://localhost:8765

## פרסום
האתר חי ב-https://guyvisuals.com (GitHub Pages מהענף main; הכתובת הישנה guy102.github.io/portfolio מפנה אליו). כל `git push` מעדכן אותו תוך דקה-שתיים.

הדומיין רשום ב-Cloudflare. ב-DNS יש 4 רשומות A ל-@ (185.199.108-111.153) ו-CNAME ‏www → guy102.github.io, כולן "DNS only" (ענן אפור) כדי ש-GitHub ינפיק את תעודת ה-HTTPS. הקובץ `CNAME` בריפו מחזיק את שם הדומיין, ואסור למחוק אותו.

- מקטע "אירוח" (`#stay` ב-index.html): חבילת תוכן לצימרים — 15–20 תמונות, 2–3 רילסים, מסירה תוך 7 ימים. טווחי מספרים עטופים ב-`dir="ltr"` כדי שלא יתהפכו בעברית.

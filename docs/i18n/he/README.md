[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# dsh-effort-slider-pro — מחוון חשיבה, 5 מצבי מהירות ודיון Ultra

בנייה משופרת מאוחדת (3.0.0) של מחוון החשיבה בסגנון Codex ובקרת מהירות בת חמש רמות הפועלת בפועל: Standard / Fast Mode (רמה מהירה מובנית) / Less Thinking / No Thinking / Ultra. ב־Ultra המארח מתאם מספר מודלים עם הקצאת תפקידים → תשובות מקבילות → סינתזה. כל הבקרות נמצאות בתפריט המודלים של DSH עם הגדרות מראה בלחיצה ימנית.

## תכונות עיקריות

- מחוון חשיבה: מסתגל ל־reasoning.efforts של המודל, תצוגה מקדימה חיה הננעלת בשחרור, 4 תחושות גרירה, מעברי 3 צבעים, אבק כוכבים ו־4 אפקטים, מצב Auto דקורטיבי
- חמש רמות מהירות: Fast Mode מזריק service_tier="fast" ל־GPT של TeamoRouter מהרשימה הלבנה דרך מתווך loopback-only; Less/No Thinking מורידים בפועל את העוצמה ומזריקים prompts ותקציבי כלים
- No Thinking: tools.restrict לכל סוכן מגביל בחומרה את הכלים ל־write / web_search / web_fetch, ומוחזר מיד ביציאה
- Ultra: Lead מקצה משימות → חברים במקביל → מנחה מסכם, עם החלפת גיבוי, cooldown של 10 דק׳, העברת קריאות כלים ואינטגרציית Agent Teams
- תפריט בגודל אוטומטי (240 px עד min(440 px, 92vw)); שישה ערוצי מארח בלתי תלויים כך שכשל יחיד לעולם אינו מסיר את הבקרות

## התחלה מהירה

התקינו את `dsh-effort-slider-pro` מלוח התוספים של DSH או השתמשו ב־`install.cmd` / `install-profile.ps1`.
גררו את מחוון החשיבה או המהירות בתפריט המודלים של העורך; לחצו לחיצה ימנית על מחוון החשיבה (לחיצה ארוכה 600 מ״ש / Shift+F10) להגדרות מראה.
סרגל הצד עוד → דיון קבוצתי מגדיר הפעלה, דיון חובה, גודל (רגיל 2–20 / דיוק גבוה 2–6) ודיוק; השינויים חלים ללא הפעלה מחדש.

## דרישות מערכת

DeepSeek Harness Desktop עם מודל התומך בחשיבה; Fast Mode דורש GPT של TeamoRouter מהרשימה הלבנה ומתווך loopback מקומי.

## הערות

- נבנה מאיחוד שני יצירות MIT: dsh-codex-effort-slider 2.0.4 ו־dsh-think-speed 1.11.0, ראו NOTICE ו־CONTRIBUTORS.md.
- כל כשל בדיון חוזר לזרם הרשמי כך שהמשתמש תמיד מקבל תשובה.

## רישיון וקרדיטים

[MIT](../../../LICENSE); מאוחד משני פרויקטי MIT, ראו NOTICE ו־CONTRIBUTORS.md.

---

לכל הפרטים, צילומי מסך והערות טכניות ראו ב [תיעוד מלא בסינית](../../../README.md)


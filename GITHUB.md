# رفع الثيم على GitHub

اتبع هذه الخطوات لرفع الثيم على GitHub.

## الخطوة 1: تجهيز حساب GitHub

إذا لم يكن لديك حساب GitHub:
1. اذهب إلى [github.com](https://github.com)
2. اضغط "Sign up"
3. أكمل خطوات التسجيل

## الخطوة 2: إنشاء Repository جديد

1. اذهب إلى [github.com/new](https://github.com/new)
2. أدخل معلومات Repository:
   - **Repository name:** `salla-digital-theme`
   - **Description:** `Salla Digital Dark Theme - ثيم احترافي لمتاجر المنتجات الرقمية`
   - **Public:** اختر Public أو Private
3. اختر **Initialize this repository with a README** (اختياري)
4. اضغط **Create repository**

## الخطوة 3: رفع الملفات

### الطريقة الأولى: من سطر الأوامر (موصى به)

```bash
# 1. اذهب إلى مجلد المشروع
cd /path/to/salla-digital-theme

# 2. هيّئ Git
git init
git add .
git commit -m "Initial commit: Salla Digital Dark Theme v1.0.0"

# 3. أضف الـ remote repository
git branch -M main
git remote add origin https://github.com/yourusername/salla-digital-theme.git

# 4. ارفع الملفات
git push -u origin main
```

### الطريقة الثانية: من واجهة GitHub

1. اذهب إلى صفحة Repository الجديدة
2. اضغط على "Upload files"
3. اختر الملفات من مجلد `salla-digital-theme`
4. اضغط "Commit changes"

## الخطوة 4: إضافة ملف README

المشروع يأتي مع README.md جاهز. تأكد من أنه يظهر بشكل صحيح:

```bash
git add README.md
git commit -m "Update README"
git push origin main
```

## الخطوة 5: إنشاء Release

لإنشاء إصدار رسمي:

1. اذهب إلى صفحة Repository
2. اضغط على "Releases" (أو "Create a release")
3. أضف المعلومات:
   - **Tag version:** `v1.0.0`
   - **Release title:** `Salla Digital Dark Theme v1.0.0`
   - **Description:** انسخ محتوى README
4. اضغط "Publish release"

## الخطوة 6: إضافة ملفات إضافية (اختياري)

### ملف .github/workflows/ci.yml للتحقق التلقائي

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Check files
      run: |
        test -f theme.json
        test -f README.md
        test -d src/views
        test -d src/assets
```

### ملف CONTRIBUTING.md للمساهمين

```markdown
# المساهمة

شكراً لاهتمامك بالمساهمة!

## الخطوات:

1. Fork المشروع
2. أنشئ فرع جديد (`git checkout -b feature/AmazingFeature`)
3. اعمل على تحسيناتك
4. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
5. Push إلى الفرع (`git push origin feature/AmazingFeature`)
6. افتح Pull Request
```

## أوامر Git المفيدة

```bash
# عرض حالة المستودع
git status

# عرض السجل
git log

# إنشاء فرع جديد
git checkout -b feature-name

# الانتقال بين الفروع
git checkout branch-name

# دمج فرع
git merge branch-name

# حذف فرع محلي
git branch -d branch-name

# تحديث من الـ remote
git pull origin main

# عرض الـ remotes
git remote -v
```

## رموز مفيدة في README

استخدم هذه الرموز لتحسين مظهر README:

```markdown
# الشارات
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Platform](https://img.shields.io/badge/platform-Salla-orange.svg)

# الأيقونات
✨ - Feature
🚀 - Launch/Build
🐛 - Bug
📱 - Mobile
⚡ - Performance
🎨 - Design
📝 - Documentation
```

## نصائح

1. **احذر من البيانات الحساسة**: لا ترفع كلمات المرور أو API keys
2. **استخدم .gitignore**: للملفات التي لا تريد رفعها
3. **اكتب رسائل commit واضحة**: بالعربية أو الإنجليزية
4. **حدّث بانتظام**: أضف التحسينات الجديدة
5. **اسمع للمساهمين**: رحب بالمشاكل والمقترحات

## قوالب Commit

```bash
# Feature
git commit -m "feat: Add new feature"

# Bug fix
git commit -m "fix: Fix the bug"

# Documentation
git commit -m "docs: Update README"

# Performance
git commit -m "perf: Improve loading speed"

# Style
git commit -m "style: Format code"
```

---

**تم رفع المشروع على GitHub بنجاح! 🎉**

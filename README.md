# Gym Workout Tracker | متتبع تمارين الجيم

A modern web app to track gym exercises, sets, reps, and weights with progress charts.

تطبيق ويب حديث لمتابعة تمارين الجيم والمجاميع والعدات والأوزان مع رسوم بيانية للتقدم.

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Zustand (state management)
- Recharts (charts)
- Local Storage (data persistence)

## Features

### English
- Add exercises (name, target muscle, category)
- Log workout sessions (sets, reps, weights)
- Keep full exercise history
- Dashboard with key performance stats
- Progress charts and exercise comparison
- Export/Import data as JSON backup
- Responsive UI for desktop and mobile

### العربية
- إضافة تمرين جديد (الاسم، العضلة المستهدفة، نوع التمرين)
- تسجيل الجلسات (المجاميع، العدات، الأوزان)
- حفظ السجل التاريخي لكل تمرين
- لوحة معلومات بالإحصائيات الأساسية
- رسوم بيانية لمتابعة التقدم ومقارنة الأداء
- تصدير واستيراد البيانات بصيغة JSON
- واجهة متجاوبة للهاتف والحاسوب

## Pages

- **Dashboard** (`/`): overview and progression chart
- **Exercises** (`/exercises`): add and browse exercises
- **Exercise Details** (`/exercises/:id`): log sets and review history
- **Statistics** (`/statistics`): best performance chart + import/export

## Project Structure

- `src/components` - reusable UI components
- `src/pages` - page-level views
- `src/hooks` - custom hooks
- `src/types` - TypeScript types
- `src/utils` - helper utilities
- `src/store` - Zustand state store
- `src/styles` - shared styles

## Installation & Run

```bash
npm install
npm run dev
```

Open: `http://localhost:5173`

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Usage Example

1. Go to **Exercises** and add `Bench Press` with `Chest` as target muscle.
2. Open exercise **Details**, add sets (e.g. `10 reps x 60 kg`, `8 reps x 70 kg`) and save.
3. Check **Dashboard** and **Statistics** to see progress and best performance.
4. Use **Export Backup** to save your data and **Import Backup** to restore it later.

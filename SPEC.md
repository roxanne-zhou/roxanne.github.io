# SZ EATS — Personal Shenzhen Food Guide

## 1. Project Overview

**Name**: SZ EATS
**Type**: Interactive food guide website
**Purpose**: Introduce Shenzhen's best restaurants to expats and visitors, curated by a local foodie
**Curator**: A Shenzhen-born-and-raised foodie who grew up exploring Futian and Nanshan's culinary scene
**Audience**: Expats, foreign visitors, non-local Chinese visitors, short-term and long-term tourists
**Languages**: English (primary), Chinese

**Personal Intro (EN)**: "I'm a second-generation immigrant to Shenzhen—born and raised here. My food guide focuses on Futian and Nanshan, the neighborhoods I know best. Guangdong cuisine is incredibly diverse: from upscale restaurants to viral hotspots to humble street stalls and farm-to-table gems. This is my personal collection—use it as a starting point, then explore and find your own favorites."

**Personal Intro (CN)**: "作为外来移民深圳的后代，我在这座城市出生和成长。我的美食收录主要集中在福田和南山——我最熟悉的两个区域。广东美食博大精深，从酒楼茶市、商业网红店到街边小食、农家乐应有尽有。这是我个人的收藏，仅供参考，欢迎大家自行探索发现属于自己的味道。"

---

## 2. Technology Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Vanilla HTML/CSS/JS | No build step, portable, easy to deploy |
| Maps | Leaflet.js + OpenStreetMap | Free, English-friendly |
| Map Tiles | CartoDB Positron (warm) | Warm cream/beige tones |
| i18n | Custom JSON-based | Lightweight, no heavy library |
| Search/Filter | Client-side JS | Instant, no backend needed |
| Data | `js/data.js` | Easy to edit and maintain |
| Deployment | GitHub Pages / Netlify | Free hosting |

---

## 3. Restaurant Data

**Total entries**: 108 restaurants across 7 categories

| Category | Count | Sub-types |
|----------|-------|-----------|
| Coffee | 15 | specialty, chain |
| Cantonese | 33 | Guangfu (21), Chaoshan (7), Hakka (5) |
| Old Local | 14 | — |
| Fusion | 12 | local/chain tags |
| Western | 21 | Italian, French, Korean, Thai, Indian, Spanish, Mexican, Georgian, Malaysian |
| Cocktail | 11 | champion bars, hotel bars, speakeasies |
| Vibe | 7 | Nightclubs, jazz, live house, R&B |

**Areas**: Luohu, Futian, Nanshan, Bao'an, Longhua

---

## 4. Design Language

### Color Palette
- **Primary**: `#C8392D` (Chinese red — appetite-stimulating)
- **Secondary**: `#E07B3C` (warm amber)
- **Background**: `#FAF7F2` (warm cream)
- **Card BG**: `#FFFFFF`
- **Text**: `#1A1A1A` (soft black)
- **Accent**: `#27AE60` (fresh green)

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (clean sans-serif)
- **Chinese**: Noto Serif SC

### Design Inspiration
Zara's Tokyo List aesthetic — editorial travel-guide style:
- Clean whitespace
- Warm cream background
- Subtle card shadows with hover lift
- Horizontal scrolling category chips
- Map + list side-by-side layout

---

## 5. Map Strategy

Each restaurant stores WGS84 lat/lng coordinates (to be geocoded from addresses).

**Navigation links per restaurant**:
| Platform | URL Format |
|----------|------------|
| Google Maps | `https://www.google.com/maps/dir/?api=1&destination=LAT,LNG` |
| Apple Maps | `https://maps.apple.com/?daddr=LAT,LNG` |
| 高德地图 | `https://uri.amap.com/navigation?to=LNG_GCJ02,LAT_GCJ02` |

WGS84 → GCJ-02 conversion needed for 高德.

---

## 6. Features

### Search
- Real-time filter (debounced 200ms)
- Searches: name, nameCn, intro, tags
- Clear button when input has content

### Category Tabs
- Horizontal scrollable chips
- Categories: All, Coffee, Cantonese, Old Local, Fusion, Western, Cocktail, Vibe

### Area Filter
- Filter buttons: All, Luohu, Futian, Nanshan, Bao'an, Longhua

### View Toggle
- Map view: Leaflet map with markers + sidebar cards
- List view: Cards only

### Closed Restaurants
- `status: "closed"` entries
- Hidden by default
- "Show closed (X)" toggle

### Language Toggle
- EN / 中文
- Persists to localStorage

---

## 7. File Structure

```
project-sztravel/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── data.js
│   └── i18n.js
└── SPEC.md
```

---

## 8. Maintenance

- **Geocoding**: Run once per restaurant to get lat/lng from addresses
- **Closed restaurants**: Set `status: "closed"` in data.js
- **Price**: Stored as CNY number, displayed as ¥XX/人
- **No ratings displayed**: Per design decision (avoids source confusion)

---

## 9. Cost

| Item | Cost |
|------|------|
| Domain | ~$10-15/yr (optional) |
| Hosting | Free (GitHub Pages / Netlify) |
| SSL | Free |
| **Total** | **$0** to start |

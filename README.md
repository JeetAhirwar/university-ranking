# University Rankings – Manual Excel/CSV Import (MERN Stack)

This is **Option B** from the Data Acquisition document: Admin uploads Excel/CSV → System validates & stores in MongoDB → Website displays rankings.

## Features

- Admin panel to upload `.xlsx` / `.xls` / `.csv`
- Automatic validation of Rank, University, Country, City, Score, Year, Source
- Public rankings table with filters (Source, Year)
- Top rankings view
- Supports multiple ranking sources: QS, THE, NIRF, USNews, Shanghai, EduRank, Webometrics
- Upsert logic (same source + year + rank → update existing)

## Sample Excel

Use the provided file:

`University_Rankings_Sample.xlsx` (in parent artifacts folder)

Columns required:

| Rank | University | Country | City | Score | Year | Source |
|------|------------|---------|------|-------|------|--------|

## Prerequisites

- Node.js 18+
- MongoDB running locally (or update `MONGO_URI` in `.env`)

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
# Make sure MongoDB is running
npm start
# Server runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
# Opens http://localhost:3000
```

### 3. Usage

1. Open http://localhost:3000
2. Go to **Admin Upload** tab
3. Upload `University_Rankings_Sample.xlsx`
4. Switch to **View Rankings** tab → data will appear
5. Filter by Source (QS / NIRF) or Year

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rankings` | List rankings (query: source, year, search, page, limit) |
| GET | `/api/rankings/top` | Top N rankings |
| GET | `/api/rankings/sources` | Available sources & years |
| POST | `/api/rankings/upload` | Upload Excel/CSV (form-data key: `file`) |
| DELETE | `/api/rankings?source=QS&year=2025` | Delete rankings |

## Project Structure

```
university-rankings/
├── backend/
│   ├── models/Ranking.js
│   ├── routes/rankings.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── RankingsTable.js
│   │   │   └── AdminUpload.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/index.html
│   └── package.json
└── README.md
```

## Notes

- No authentication is added (add JWT/admin login for production).
- File size limit: 5MB.
- For production: add auth, rate limiting, and proper error logging.

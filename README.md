# SportSphere 🏆

A full-stack MEAN (MongoDB, Express, Angular, Node.js) web application for finding and reviewing local sporting events. Built as a clone of the Loc8r architecture pattern with full CRUD operations for events and nested reviews.

## 📋 Project Overview

**SportSphere** allows users to:
- Browse sporting events in their area
- View detailed event information including location maps (Leaflet)
- Add, edit, and delete events
- Add, edit, and delete reviews for events
- Automatic rating calculation based on review scores

### Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   Angular   │ HTTP │   Express    │ REST │  MongoDB    │
│  Frontend   │─────▶│   REST API   │─────▶│   Atlas/    │
│ (Port 4200) │      │  (Port 3000) │      │   Local     │
└─────────────┘      └──────────────┘      └─────────────┘
```

**Tech Stack:**
- **Frontend:** Angular 18 (standalone components), Tailwind CSS, Leaflet maps
- **Backend:** Node.js, Express 4, Mongoose 8
- **Database:** MongoDB (local or Atlas)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** (local installation or MongoDB Atlas account)

### Backend Setup

```powershell
cd backend
npm install
npm run dev          # Start API with nodemon
npm run seed         # (Optional) Seed sample events
```

API runs at **http://localhost:3000**

### Frontend Setup

```powershell
cd sportsphere-ui
npm install
npm start            # Angular dev server
```

Frontend runs at **http://localhost:4200**

---

## 📁 Project Structure

```
sport_hub/
├── backend/                       # Express REST API
│   ├── app.js                    # Main server
│   ├── .env                      # MongoDB URI
│   ├── seed.js                   # Database seeder
│   └── app_api/
│       ├── models/
│       │   ├── db.js            # MongoDB connection
│       │   └── event.js         # Event + Review schema
│       ├── controllers/
│       │   └── events.js        # CRUD logic
│       └── routes/
│           └── index.js         # API routes
└── sportsphere-ui/                # Angular 18 frontend
    ├── src/app/
    │   ├── components/           # Event list, detail, forms
    │   ├── services/             # HTTP client
    │   └── app.routes.ts         # Routing config
    └── tailwind.config.js
```

---

## 🗄️ Database Schema

```javascript
Event {
  eventName: String,
  eventAddress: String,
  hosters: [String],
  facilities: [String],
  rating: Number (0-5),
  coords: { type: "Point", coordinates: [lng, lat] },
  openingTimes: [{ days, opening, closing, closed }],
  reviews: [{ author, rating, reviewText, createdOn }]
}
```

---

## 🔧 Configuration

**Backend `.env`:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/sportsphere
PORT=3000
```

For **MongoDB Atlas**, update `MONGO_URI` with your connection string.

---

## 🌱 Seeding Data

```powershell
cd backend
npm run seed
```

Inserts 2 sample sporting events with reviews.

---

## 🧪 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/events` | List all events |
| POST | `/api/events` | Create event |
| GET | `/api/events/:eventid` | Get single event |
| PUT | `/api/events/:eventid` | Update event |
| DELETE | `/api/events/:eventid` | Delete event |
| POST | `/api/events/:eventid/reviews` | Add review |
| GET | `/api/events/:eventid/reviews/:reviewid` | Get review |
| PUT | `/api/events/:eventid/reviews/:reviewid` | Update review |
| DELETE | `/api/events/:eventid/reviews/:reviewid` | Delete review |

---

## 🎨 Frontend Features

- **Event List:** Grid view with Add/Edit/View buttons
- **Event Detail:** Full info + Leaflet map + reviews
- **Event Form:** Add/edit events with coordinate input
- **Review Form:** Add/edit reviews (author, rating 1-5, text)
- **Styling:** Tailwind CSS + responsive design

---

## 📦 Deployment

### Backend (Heroku/Render/Railway)
1. Set `MONGO_URI` to MongoDB Atlas
2. Deploy via Git

### Frontend (Vercel/Netlify)
1. Build: `ng build --configuration production`
2. Deploy `dist/sportsphere-ui/browser`
3. Update API URL in `events.service.ts`

---

## 🐛 Troubleshooting

**MongoDB connection error:**  
Ensure MongoDB is running or Atlas connection string is correct.

**CORS issues:**  
Backend has CORS enabled by default for local dev.

**Leaflet map not showing:**  
Check that Leaflet CSS is imported in `styles.css`.

---

## 👥 Contributing

1. Fork the repo
2. Create feature branch
3. Commit changes
4. Open Pull Request

---

## 📄 License

MIT License

---

## 🙏 Acknowledgments

Inspired by **Loc8r** from *Getting MEAN with Mongo, Express, Angular, and Node*.

---

## 📞 Contact

**Author:** ashrith1825  
**Repo:** [sport_hub](https://github.com/ashrith1825/sport_hub)

For issues, [open an issue](https://github.com/ashrith1825/sport_hub/issues).
    
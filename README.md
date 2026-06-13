# GitHub Profile Analyzer API

A robust REST API designed to fetch, analyze, and store GitHub profiles. It computes valuable insights—such as a developer's total stars, forks, primary languages, and account age—and stores this aggregated data for future queries.

All internal code and API responses consistently follow the standard `camelCase` naming convention.

---

## 🚀 Getting Started

1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up `.env`:** Configure your environment variables (e.g., `PORT`, `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and optionally `GITHUB_TOKEN`).
4. **Start the server:**
   ```bash
   npm start
   ```

---

## 📚 API Endpoints

All API endpoints are prefixed with `/api/githubProfiles`.

### 1. Analyze & Store Profile

Fetches the user's data and repositories directly from the GitHub API, computes insights, and securely stores the result in the database.

- **URL:** `/api/githubProfiles/:githubUsername`
- **Method:** `POST`
- **URL Parameters:**
  - `githubUsername` *(Required)*: The exact GitHub handle to analyze.

#### Success Response
- **Code:** `200 OK`
- **Content-Type:** `application/json`
```json
{
  "success": true,
  "message": "Profile analyzed and stored successfully.",
  "data": {
    "githubUsername": "octocat",
    "insights": {
      "totalStars": 1245,
      "totalForks": 312,
      "accountAgeYears": 11.45
    },
    "languages": {
      "JavaScript": 15,
      "Python": 4,
      "HTML": 2
    }
  }
}
```

#### Error Response (If user is not found)
- **Code:** `404 Not Found`
```json
{
  "success": false,
  "message": "GitHub profile not found"
}
```

---

### 2. Get All Analyzed Profiles

Retrieves a simplified list of all GitHub profiles that have been previously analyzed and stored in the database.

- **URL:** `/api/githubProfiles/`
- **Method:** `GET`

#### Success Response
- **Code:** `200 OK`
- **Content-Type:** `application/json`
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "githubUsername": "octocat",
      "fullName": "The Octocat",
      "publicRepos": 21,
      "totalStars": 1245,
      "updatedAt": "2023-10-25T14:32:00.000Z"
    },
    {
      "githubUsername": "torvalds",
      "fullName": "Linus Torvalds",
      "publicRepos": 6,
      "totalStars": 150000,
      "updatedAt": "2023-10-25T14:35:00.000Z"
    }
  ]
}
```

---

### 3. Get Single Profile Data

Retrieves the complete, detailed database record of a previously analyzed GitHub profile.

- **URL:** `/api/githubProfiles/:githubUsername`
- **Method:** `GET`
- **URL Parameters:**
  - `githubUsername` *(Required)*: The exact GitHub handle to retrieve.

#### Success Response
- **Code:** `200 OK`
- **Content-Type:** `application/json`
```json
{
  "success": true,
  "data": {
    "id": 1,
    "githubUsername": "octocat",
    "fullName": "The Octocat",
    "bio": "GitHub mascot.",
    "publicRepos": 21,
    "followers": 4500,
    "following": 12,
    "totalStars": 1245,
    "totalForks": 312,
    "accountAgeYears": 11.45,
    "topLanguages": [
      {
        "languageName": "JavaScript",
        "repoCount": 15
      },
      {
        "languageName": "Python",
        "repoCount": 4
      }
    ],
    "createdAt": "2023-10-25T14:32:00.000Z",
    "updatedAt": "2023-10-25T14:32:00.000Z"
  }
}
```

#### Error Response (If profile hasn't been analyzed yet)
- **Code:** `404 Not Found`
```json
{
  "success": false,
  "message": "Profile not found in database"
}
```

---

## 🛠 Tech Stack
* **Node.js** & **Express**
* **MySQL** (using `mysql2`)
* **Axios** (for GitHub API communication)

---

## ☁️ Deployment (Vercel)

This project is fully configured to be deployed on [Vercel](https://vercel.com/) out of the box using Vercel Serverless Functions.

1. **Install Vercel CLI (optional):**
   ```bash
   npm i -g vercel
   ```
2. **Deploy:**
   Run the following command in the root of your project:
   ```bash
   vercel
   ```
3. **Configure Environment Variables:**
   Go to your project's settings dashboard on Vercel and securely add your `.env` variables (Database Host, Database Password, etc.).

*(Note: Because Vercel serverless functions are stateless, ensure your database is hosted externally on a cloud provider like PlanetScale, AWS RDS, or Aiven, and that your `DB_HOST` in Vercel points to your remote database.)*

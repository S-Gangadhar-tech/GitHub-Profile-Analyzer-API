require('dotenv').config();
const app = require('./app');
const pool = require('./config/databaseConfig');

const PORT = process.env.PORT || 5000;

// Test DB Connection before starting the server
pool.getConnection()
  .then(async (connection) => {
    console.log('Database connected successfully');

    // Automatically create the table if it doesn't exist
    try {
      await connection.query(`
        CREATE TABLE IF NOT EXISTS analyzedProfiles (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) UNIQUE NOT NULL,
            name VARCHAR(255),
            bio TEXT,
            publicRepos INT DEFAULT 0,
            followers INT DEFAULT 0,
            following INT DEFAULT 0,
            avatarUrl VARCHAR(255),
            totalStars INT DEFAULT 0,
            totalForks INT DEFAULT 0,
            accountAgeYears DECIMAL(5, 2) DEFAULT 0.00,
            topLanguages JSON,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `);
      console.log('Database tables verified/created successfully');
    } catch (err) {
      console.error('Error creating database tables:', err);
    } finally {
      connection.release();
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to the database', error);
    process.exit(1);
  });

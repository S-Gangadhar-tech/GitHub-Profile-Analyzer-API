require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 5000;

// Test DB Connection before starting the server
pool.getConnection()
  .then(async (connection) => {
    console.log('Database connected successfully');

    // Automatically create the table if it doesn't exist
    try {
      await connection.query(`
        CREATE TABLE IF NOT EXISTS analyzed_profiles (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) UNIQUE NOT NULL,
            name VARCHAR(255),
            bio TEXT,
            public_repos INT DEFAULT 0,
            followers INT DEFAULT 0,
            following INT DEFAULT 0,
            avatar_url VARCHAR(255),
            total_stars INT DEFAULT 0,
            total_forks INT DEFAULT 0,
            account_age_years DECIMAL(5, 2) DEFAULT 0.00,
            top_languages JSON,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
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

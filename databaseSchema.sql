CREATE DATABASE IF NOT EXISTS githubAnalyzer;
USE githubAnalyzer;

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

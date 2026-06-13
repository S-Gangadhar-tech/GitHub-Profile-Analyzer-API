const pool = require('../config/databaseConfig');

const saveProfile = async (profileData) => {
  const {
    login,
    name,
    bio,
    publicRepos,
    followers,
    following,
    avatarUrl,
    totalStars,
    totalForks,
    accountAgeYears,
    topLanguages
  } = profileData;

  // Insert or update (upsert)
  const query = `
    INSERT INTO analyzedProfiles 
    (username, name, bio, publicRepos, followers, following, avatarUrl, totalStars, totalForks, accountAgeYears, topLanguages) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE 
    name = VALUES(name), bio = VALUES(bio), publicRepos = VALUES(publicRepos), 
    followers = VALUES(followers), following = VALUES(following), 
    avatarUrl = VALUES(avatarUrl), totalStars = VALUES(totalStars), totalForks = VALUES(totalForks),
    accountAgeYears = VALUES(accountAgeYears), topLanguages = VALUES(topLanguages), updatedAt = CURRENT_TIMESTAMP
  `;

  const [result] = await pool.execute(query, [
    login,
    name,
    bio,
    publicRepos,
    followers,
    following,
    avatarUrl,
    totalStars || 0,
    totalForks || 0,
    accountAgeYears || 0.00,
    JSON.stringify(topLanguages || [])
  ]);

  return result;
};

const getAllProfiles = async () => {
  const [rows] = await pool.execute('SELECT * FROM analyzedProfiles ORDER BY updatedAt DESC');
  return rows;
};

const getProfileByUsername = async (username) => {
  const [rows] = await pool.execute('SELECT * FROM analyzedProfiles WHERE username = ?', [username]);
  return rows[0];
};

module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername
};

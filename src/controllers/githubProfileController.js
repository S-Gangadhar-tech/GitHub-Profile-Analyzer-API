const { fetchGitHubProfile, fetchGitHubRepos } = require('../services/githubApiService');
const { saveProfile, getAllProfiles, getProfileByUsername } = require('../models/githubProfileModel');

const analyzeProfile = async (req, res, next) => {
  try {
    const { githubUsername } = req.params;

    if (!githubUsername) {
      return res.status(400).json({
        success: false,
        message: 'GitHub username is required'
      });
    }

    // Fetch from GitHub
    const githubData = await fetchGitHubProfile(githubUsername);
    const reposData = await fetchGitHubRepos(githubUsername);

    // Compute metrics
    const totalStars = reposData.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
    const totalForks = reposData.reduce((acc, repo) => acc + (repo.forks_count || 0), 0);
    
    const ageMs = new Date() - new Date(githubData.created_at);
    const accountAgeYears = Number((ageMs / (1000 * 60 * 60 * 24 * 365.25)).toFixed(2));

    const languageCounts = {};
    reposData.forEach(repo => {
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    });
    const topLanguages = Object.entries(languageCounts)
      .map(([languageName, repoCount]) => ({ languageName, repoCount }))
      .sort((a, b) => b.repoCount - a.repoCount);

    const fullProfileData = {
      login: githubData.login,
      name: githubData.name,
      bio: githubData.bio,
      publicRepos: githubData.public_repos,
      followers: githubData.followers,
      following: githubData.following,
      avatarUrl: githubData.avatar_url,
      totalStars,
      totalForks,
      accountAgeYears,
      topLanguages
    };

    // Save/Update in DB
    await saveProfile(fullProfileData);

    // Fetch the updated profile from DB to return
    const savedProfile = await getProfileByUsername(githubData.login);

    const languages = {};
    topLanguages.forEach(item => {
      languages[item.languageName] = item.repoCount;
    });

    res.status(200).json({
      success: true,
      message: 'Profile analyzed and stored successfully.',
      data: {
        githubUsername: savedProfile.username,
        insights: {
          totalStars: savedProfile.totalStars,
          totalForks: savedProfile.totalForks,
          accountAgeYears: Number(savedProfile.accountAgeYears)
        },
        languages
      }
    });
  } catch (error) {
    if (error.message === 'GitHub profile not found') {
      return res.status(404).json({
        success: false,
        message: 'GitHub profile not found'
      });
    }
    next(error);
  }
};

const getProfilesList = async (req, res, next) => {
  try {
    const profiles = await getAllProfiles();
    const formattedProfiles = profiles.map(p => ({
      githubUsername: p.username,
      fullName: p.name,
      publicRepos: p.publicRepos,
      totalStars: p.totalStars,
      updatedAt: p.updatedAt
    }));

    res.status(200).json({
      success: true,
      count: formattedProfiles.length,
      data: formattedProfiles
    });
  } catch (error) {
    next(error);
  }
};

const getSingleProfile = async (req, res, next) => {
  try {
    const { githubUsername } = req.params;
    const profile = await getProfileByUsername(githubUsername);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found in database'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: profile.id,
        githubUsername: profile.username,
        fullName: profile.name,
        bio: profile.bio,
        publicRepos: profile.publicRepos,
        followers: profile.followers,
        following: profile.following,
        totalStars: profile.totalStars,
        totalForks: profile.totalForks,
        accountAgeYears: Number(profile.accountAgeYears),
        createdAt: profile.createdAt,
        updatedAt: profile.updatedAt,
        topLanguages: typeof profile.topLanguages === 'string'
          ? JSON.parse(profile.topLanguages)
          : (profile.topLanguages || [])
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeProfile,
  getProfilesList,
  getSingleProfile
};

// backend/routes/profile.js
const express = require('express');
const router = express.Router();
const UserProfile = require('../modules/userProfile');
const authMiddleware = require('../middleware/auth'); // if you have auth middleware

// Create or update profile
router.post('/profile', authMiddleware, async (req, res) => {
  const { name, skills, projects, githubLink } = req.body;
  try {
    let profile = await UserProfile.findOne({ userId: req.user._id });
    if (profile) {
      // update profile
      profile.name = name;
      profile.skills = skills;
      profile.projects = projects;
      profile.githubLink = githubLink;
      await profile.save();
      return res.json(profile);
    }

    // create profile
    profile = new UserProfile({
      userId: req.user._id,
      name,
      skills,
      projects,
      githubLink
    });
    await profile.save();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get own profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

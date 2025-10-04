const { execSync } = require('child_process');

exports.healthz = (req, res) => {
  let commit = 'unknown';
  try {
    commit = execSync('git rev-parse HEAD').toString().trim();
  } catch (e) {}
  res.json({ status: 'ok', commit });
};
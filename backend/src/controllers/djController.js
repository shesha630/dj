const pool = require('../config/db');

const searchDjs = async (req, res, next) => {
  try {
    const { location, genre, minPrice = 0, maxPrice = 999999, minRating = 0 } = req.query;

    const [rows] = await pool.query(
      `SELECT d.id, d.stage_name, d.location, p.base_price, p.experience_years,
              COALESCE(AVG(r.rating), 0) AS avg_rating
       FROM djs d
       JOIN dj_profiles p ON p.dj_id = d.id
       LEFT JOIN reviews r ON r.dj_id = d.id
       WHERE (? IS NULL OR d.location = ?)
         AND (? IS NULL OR FIND_IN_SET(?, p.genres) > 0)
         AND p.base_price BETWEEN ? AND ?
       GROUP BY d.id, d.stage_name, d.location, p.base_price, p.experience_years
       HAVING avg_rating >= ?
       ORDER BY avg_rating DESC, p.base_price ASC`,
      [location || null, location || null, genre || null, genre || null, Number(minPrice), Number(maxPrice), Number(minRating)]
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
};

const getDjById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      `SELECT d.*, p.bio, p.genres, p.base_price, p.premium_price, p.experience_years, p.media_urls
       FROM djs d
       JOIN dj_profiles p ON p.dj_id = d.id
       WHERE d.id = ?`,
      [id]
    );

    if (!rows.length) return res.status(404).json({ message: 'DJ not found' });
    res.json(rows[0]);
  } catch (error) {
    next(error);
  }
};

module.exports = { searchDjs, getDjById };

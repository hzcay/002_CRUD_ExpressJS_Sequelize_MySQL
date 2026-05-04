const db = require('../models');

const connectDB = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Kết nối MySQL thành công.');
  } catch (error) {
    console.error('Không kết nối được MySQL:', error.message);
  }
};

module.exports = connectDB;

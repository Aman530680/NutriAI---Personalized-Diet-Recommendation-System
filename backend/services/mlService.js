const axios = require('axios');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

/**
 * Call Python ML API to get recommended macros and calories adjustments
 * @param {Object} data { age, bmi, activity_level, goal }
 */
const getMacroRecommendation = async (data) => {
    try {
        const response = await axios.post(`${ML_SERVICE_URL}/predict/macros`, data);
        return response.data;
    } catch (error) {
        console.error('Error fetching ML recommendation:', error.message);
        throw error;
    }
};

module.exports = {
    getMacroRecommendation
};

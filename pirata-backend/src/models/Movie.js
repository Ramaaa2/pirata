const mongoose = require('mongoose');
const MovieSchema = new mongoose.Schema({
    title: String,
    poster: String,
    streamUrl: String,
    quality: String,
    source: String,
    approved: { type: Boolean, default: false }
});
module.exports = mongoose.model('Movie', MovieSchema);
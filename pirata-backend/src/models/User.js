const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    password: String, // guardaremos hash con bcryptjs
    role: { type: String, default: 'user' } // 'user' o 'admin'
});
module.exports = mongoose.model('User', UserSchema);
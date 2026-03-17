const mongoose = require('mongoose');

const outfitSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: 'My Outfit'
    },
    top: {
        type: Boolean, // true if wearing t-shirt, false if bare
        default: true
    },
    bottom: {
        type: Boolean, // true if wearing jeans
        default: true
    },
    topColor: {
        type: String,
        default: '#ffffff'
    },
    bottomColor: {
        type: String,
        default: '#0000ff'
    }
}, { timestamps: true });

module.exports = mongoose.model('Outfit', outfitSchema);
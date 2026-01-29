import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    user_name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    id: {
        type: String,
        required: true,
        unique: true,
    },
});
export default mongoose.model('UserSchema', userSchema);
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongodb connected succesfully");
    } catch(err) {
        console.error('Mongodb connection failed', err);
        process.exit(1);
    }
}

export default connectDB;
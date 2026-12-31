import mongoose from "mongoose";

const DBconnection = async () => {
  try {

    await mongoose.connect(process.env.DB_CONNECTION, {
      serverSelectionTimeoutMS: 9000
    });
    console.log('Db connected successfully 👍');

  } catch (error) {
    console.log('connection Error :', error);



  }
}

export default DBconnection

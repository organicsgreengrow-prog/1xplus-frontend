import mongoose from "mongoose";

const testSchema =
  new mongoose.Schema({

    testName: String,

    category: String,

    department: String,

    price: Number,

    template: String,

    createdAt: {
      type: Date,
      default: Date.now,
    },

});

export default mongoose.model(
  "Test",
  testSchema
);
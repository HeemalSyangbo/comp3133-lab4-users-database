const mongoose = require('mongoose');

const GeoSchema = new mongoose.Schema(
  {
    lat: {
      type: String,
      required: true,
      trim: true,
    },
    lng: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const AddressSchema = new mongoose.Schema(
  {
    street: {
      type: String,
      required: true,
      trim: true,
    },
    suite: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    zipcode: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{5}-\d{4}$/, 'Zipcode must be in the format 00000-0000'],
    },
    geo: {
      type: GeoSchema,
      required: true,
    },
  },
  { _id: false }
);

const CompanySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    catchPhrase: {
      type: String,
      required: true,
      trim: true,
    },
    bs: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
    username: {
      type: String,
      required: [true, 'Username is required'],
      trim: true,
      unique: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/.+@.+\..+/, 'Please fill a valid email address'],
    },
    address: {
      type: AddressSchema,
      required: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
    },
    website: {
      type: String,
      required: [true, 'Website is required'],
      trim: true,
    },
    company: {
      type: CompanySchema,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', UserSchema);


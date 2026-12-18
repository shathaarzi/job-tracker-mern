import mongoose from 'mongoose';

export const APPLICATION_STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      minlength: [2, 'Company name must be at least 2 characters'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      minlength: [2, 'Role must be at least 2 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: 'Status must be Applied, Interview, Offer, or Rejected',
      },
      default: 'Applied',
    },
  },
  { timestamps: true }
);

export const Application = mongoose.model('Application', applicationSchema);
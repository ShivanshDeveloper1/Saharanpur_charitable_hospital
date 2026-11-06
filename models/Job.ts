import mongoose, { Schema, model, models } from 'mongoose'

export interface IJobApplication {
  fullName: string
  phone: string
  email: string
  jobTitle: string
  coverNote?: string
  resumeUrl?: string
  resumePublicId?: string
  createdAt?: Date
  updatedAt?: Date
}

const JobSchema = new Schema<IJobApplication>(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    jobTitle: { type: String, required: true, trim: true },
    coverNote: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    resumePublicId: { type: String, default: '' },
  },
  { timestamps: true }
)

const Job = models.Job || model<IJobApplication>('Job', JobSchema)

export default Job

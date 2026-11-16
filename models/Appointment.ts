import mongoose, { Schema, model, models } from 'mongoose';

export interface IAppointment {
  tokenNumber: string;
  doctorSlug: string;
  doctorName: string;
  specialty: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "11:15 AM"
  visitType: 'new' | 'followup';
  fee: number;
  patientName: string;
  patientPhone: string;
  patientAge?: string;
  problem?: string;
  status: 'confirmed' | 'cancelled';
  createdAt?: Date;
  updatedAt?: Date;
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    tokenNumber: { type: String, required: true, trim: true },
    doctorSlug: { type: String, required: true, trim: true, index: true },
    doctorName: { type: String, required: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true, index: true },
    timeSlot: { type: String, required: true, trim: true },
    visitType: { type: String, enum: ['new', 'followup'], default: 'new' },
    fee: { type: Number, required: true },
    patientName: { type: String, required: true, trim: true },
    patientPhone: { type: String, required: true, trim: true },
    patientAge: { type: String, trim: true, default: '' },
    problem: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  },
  { timestamps: true }
);

// Compound unique index to prevent duplicate booking of the same slot
AppointmentSchema.index({ doctorSlug: 1, date: 1, timeSlot: 1 }, { unique: true });

const Appointment = models.Appointment || model<IAppointment>('Appointment', AppointmentSchema);

export default Appointment;

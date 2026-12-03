import { randomUUID } from 'node:crypto'
import { model, models, Schema } from 'mongoose'

const AutoBlogGenerationLockSchema = new Schema({
  _id: { type: String, required: true },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true },
})

const AutoBlogGenerationLock =
  models.AutoBlogGenerationLock || model('AutoBlogGenerationLock', AutoBlogGenerationLockSchema)

export class AutoBlogLockBusyError extends Error {
  constructor() {
    super('Another Auto Blog request is already in progress. Please wait and try again.')
    this.name = 'AutoBlogLockBusyError'
  }
}

export async function acquireAutoBlogLock(key: string, leaseMs: number) {
  const token = randomUUID()
  const now = new Date()

  try {
    const lock = await AutoBlogGenerationLock.findOneAndUpdate(
      { _id: key, expiresAt: { $lte: now } },
      { $set: { token, expiresAt: new Date(now.getTime() + leaseMs) } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    ).lean()

    if (!lock || lock.token !== token) throw new AutoBlogLockBusyError()
    return token
  } catch (error) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      throw new AutoBlogLockBusyError()
    }
    throw error
  }
}

export async function releaseAutoBlogLock(key: string, token: string) {
  await AutoBlogGenerationLock.deleteOne({ _id: key, token })
}

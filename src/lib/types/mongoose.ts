import type mongoose from 'mongoose';

export type FilterQuery<T> = Parameters<typeof mongoose.sanitizeFilter<T>>[0];

export type FilterPipeline = Record<string, FilterQuery<unknown>>;

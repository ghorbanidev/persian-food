import {z} from 'zod';
import { verifySchema } from './verify.schema';

export type VerifyUserModel = z.infer<typeof verifySchema>
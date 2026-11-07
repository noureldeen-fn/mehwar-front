import { z } from 'zod';

export const activityRegistrationSchema = z.object({
  fullName: z.string().min(3, { message: 'nameRequired' }),
  email: z.string().email({ message: 'emailInvalid' }),
  university: z.string().min(2, { message: 'universityRequired' }),
  studentId: z.string().min(4, { message: 'studentIdInvalid' }),
  club: z.string().min(1),
});

export type ActivityRegistrationInput = z.infer<typeof activityRegistrationSchema>;

export const activityFilterSchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  university: z.string().optional(),
});

export type ActivityFilterInput = z.infer<typeof activityFilterSchema>;

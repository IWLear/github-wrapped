import { z } from 'zod';
export const wrappedDataSchema = z.object({
    username: z.string(),
    displayName: z.string(),
    avatarUrl: z.string(),
    totalStars: z.number(),
    totalRepos: z.number(),
    totalCommitsThisYear: z.number(),
    longestStreak: z.number(),
    busiestWeekday: z.string(),
    mostUsedLanguage: z.string(),
    mostStarredRepo: z.object({ name: z.string(), stars: z.number() }),
    firstCommitAnniversary: z.string(),
    accountCreatedAt: z.string(),
    contributionActivity: z.array(z.object({ date: z.string(), count: z.number() })),
    repoLanguages: z.array(z.object({ name: z.string(), percentage: z.number() })),
    error: z.string().optional(),
    rateLimit: z.object({ remaining: z.number(), resetAt: z.string() }).optional()
});

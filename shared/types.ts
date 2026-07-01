export interface WrappedData {
  username: string;
  displayName: string;
  avatarUrl: string;
  totalStars: number;
  totalRepos: number;
  totalCommitsThisYear: number;
  longestStreak: number;
  busiestWeekday: string;
  mostUsedLanguage: string;
  mostStarredRepo: { name: string; stars: number };
  firstCommitAnniversary: string;
  accountCreatedAt: string;
  contributionActivity: Array<{ date: string; count: number }>;
  repoLanguages: Array<{ name: string; percentage: number }>;
  error?: string;
  rateLimit?: {
    remaining: number;
    resetAt: string;
  };
}

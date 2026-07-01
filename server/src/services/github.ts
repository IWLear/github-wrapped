import axios, { AxiosError } from 'axios';
import NodeCache from 'node-cache';
import { WrappedData } from '../../../shared/types.js';
import { transformWrappedData } from '../transformers/wrapped.js';

const cache = new NodeCache({ stdTTL: 600 });

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'github-wrapped'
  }
});

export async function getWrappedDataForUser(username: string): Promise<WrappedData> {
  const cacheKey = `wrapped:${username}`;
  const cached = cache.get<WrappedData>(cacheKey);
  if (cached) return cached;

  try {
    const [profileRes, reposRes, commitsRes] = await Promise.all([
      github.get(`/users/${username}`),
      github.get(`/users/${username}/repos?per_page=100&type=owner`),
      github.get(`/users/${username}/events?per_page=100`)
    ]);

    const profile = profileRes.data;
    const repos = reposRes.data;
    const events = commitsRes.data;

    const data = transformWrappedData({
      username,
      profile,
      repos,
      events
    });

    cache.set(cacheKey, data);
    return data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    const status = axiosError.response?.status;
    const message = axiosError.response?.data?.message ?? axiosError.message;

    if (status === 404) {
      throw new Error(`GitHub user "${username}" was not found`);
    }

    if (status === 403) {
      throw new Error(message.includes('rate limit') ? 'GitHub API rate limited, please try again later' : 'This account is private or inaccessible');
    }

    throw new Error(message || 'Unable to fetch GitHub stats');
  }
}

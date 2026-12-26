//* Define types for repository and user data (fetching for useGitHubData)
export type GitHubRepo = {
  /** Core identifiers */
  id: number;
  node_id?: string; //? FUTURE: GraphQL / API cross-use
  name: string;
  full_name?: string;

  /** Descriptive info */
  description: string | null; //? FIXED: GitHub can return null
  homepage?: string | null;
  topics?: string[]; //? FUTURE: repo topics/tags

  /** URLs */
  html_url: string;
  clone_url?: string;
  ssh_url?: string;

  /** Stats */
  stargazers_count: number;
  watchers_count?: number; //? USED in UI
  forks_count: number;
  open_issues_count?: number;
  size?: number; //? repo size in KB

  /** Language & tech */
  language: string | null;
  languages_url?: string; //? FUTURE: language breakdown
  default_branch?: string;

  /** Activity */
  created_at?: string;
  updated_at?: string;
  pushed_at?: string;

  /** Licensing */
  license?: {
    key: string;
    name: string;
    spdx_id: string;
    url: string | null;
  } | null;

  /** Repo state */
  private?: boolean;
  archived?: boolean;
  disabled?: boolean;
};

export type UserInfo = {
  name: string;
  email: string | null;
  avatar_url: string;
  lastLogin?: Date;
  lastUpdated?: Date;
  lastLoginIP?: string;
};

//* GitHub Data Type
export type GitHubData = {
  user: UserInfo;
  repos: GitHubRepo[];
};

//* Zustand login auth state
export interface AuthState {
  user: UserInfo | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (userData: {
    user: UserInfo;
    accessToken: string;
    refreshToken: string;
  }) => void;
  logout: () => void;
}

//* Frontend Project Type for github (for useProjectData)
export type Project = {
  _id: string;

  githubId: number;

  name: string;
  fullName?: string;

  description?: string | null;
  homepage?: string | null;

  htmlUrl: string;

  stargazersCount: number;
  forksCount: number;
  watchersCount?: number;
  openIssuesCount?: number;

  language?: string | null;

  createdAtGitHub?: string;
  updatedAtGitHub?: string;
  pushedAtGitHub?: string;

  imageUrl?: string;
  isFeatured: boolean;
  isHidden: boolean;
  order: number;
};

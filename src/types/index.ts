import { 
  User, 
  Quest, 
  QuestSubmission, 
  UserBadge, 
  PointTransaction, 
  Admin,
  QuestCategory,
  SubmissionType,
  SubmissionStatus,
  BadgeRarity,
  AdminRole
} from '@prisma/client'

export type {
  User,
  Quest,
  QuestSubmission,
  UserBadge,
  PointTransaction,
  Admin,
  QuestCategory,
  SubmissionType,
  SubmissionStatus,
  BadgeRarity,
  AdminRole
}

export interface UserWithRelations extends User {
  questSubmissions: QuestSubmission[]
  badges: UserBadge[]
  pointTransactions: PointTransaction[]
}

export interface QuestWithRelations extends Quest {
  submissions: QuestSubmission[]
  badges: UserBadge[]
}

export interface QuestSubmissionWithRelations extends QuestSubmission {
  quest: Quest
  user: User
}

export interface AuthUser {
  id: string
  email: string
  username: string
  firstName: string
  lastName: string
  isAdmin?: boolean
}

export interface RegisterData {
  email: string
  password: string
  username: string
  firstName: string
  lastName: string
  bio?: string
  twitterHandle?: string
  linkedinHandle?: string
  githubHandle?: string
}

export interface LoginData {
  email: string
  password: string
}

export interface QuestFilter {
  category?: QuestCategory
  status?: 'available' | 'in_progress' | 'completed' | 'locked'
  pointRange?: { min: number; max: number }
  difficulty?: number
  search?: string
}

export interface LeaderboardEntry {
  id: string
  username: string
  firstName: string
  lastName: string
  totalPoints: number
  badgeCount: number
  avatar?: string
  position: number
}

export interface DashboardStats {
  totalPoints: number
  completedQuests: number
  earnedBadges: number
  position: number
}
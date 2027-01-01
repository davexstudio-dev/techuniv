/**
 * Port de stockage : commentaires, besoins clients et demandes de formation.
 * Interface complète dès le départ ; les adaptateurs (mémoire, puis Supabase) l'implémentent en entier.
 */
export type CommentStatus = "pending" | "approved" | "rejected"

export type Comment = {
  id: string
  postSlug: string
  authorName: string
  body: string
  status: CommentStatus
  createdAt: string
}

export type NewComment = Pick<Comment, "postSlug" | "authorName" | "body">

export interface CommentStore {
  /** Enregistre un commentaire en attente de modération. */
  create(input: NewComment): Promise<Comment>
  /** Commentaires approuvés d'un billet, du plus ancien au plus récent. */
  listApproved(postSlug: string): Promise<Comment[]>
  /** Commentaires en attente, du plus ancien au plus récent. */
  listPending(): Promise<Comment[]>
  /** `null` si le commentaire n'existe pas. */
  setStatus(id: string, status: CommentStatus): Promise<Comment | null>
}

export type MailStatus = "pending" | "sent" | "failed" | "capped"
export type ProjectType = "showcase" | "web" | "mobile" | "integration" | "other"
export type Budget = "under-500k" | "500k-2m" | "2m-5m" | "over-5m"
export type Deadline = "under-2-weeks" | "1-month" | "3-months" | "flexible"
export type Priority = "high" | "normal" | "low"
export type FollowUp = "new" | "analysis" | "proposal-ready" | "proposal-sent"

export type ClientNeed = {
  id: string
  name: string
  email: string
  company?: string
  projectType: ProjectType
  description: string
  budget: Budget
  deadline: Deadline
  priority: Priority
  mailStatus: MailStatus
  followUp: FollowUp
  note: string
  createdAt: string
}

export type NewClientNeed = Omit<
  ClientNeed,
  "id" | "createdAt" | "mailStatus" | "followUp" | "note"
>

export interface ClientNeedStore {
  create(input: NewClientNeed): Promise<ClientNeed>
  /** Par priorité décroissante, puis du plus récent au plus ancien. */
  list(): Promise<ClientNeed[]>
  setMailStatus(id: string, mailStatus: MailStatus): Promise<ClientNeed | null>
  setFollowUp(id: string, update: Pick<ClientNeed, "followUp" | "note">): Promise<ClientNeed | null>
}

export type TrainingFormat = "onsite" | "online" | "hybrid"
export type TrainingLevel = "beginner" | "intermediate" | "advanced"
export type Perspective =
  "new-skills" | "employment" | "career-change" | "freelance" | "upskilling" | "other"

export type TrainingRequest = {
  id: string
  name: string
  email: string
  format: TrainingFormat
  level: TrainingLevel
  perspectives: Perspective[]
  otherDetail?: string
  mailStatus: MailStatus
  createdAt: string
}

export type NewTrainingRequest = Omit<TrainingRequest, "id" | "createdAt" | "mailStatus">

export interface TrainingRequestStore {
  create(input: NewTrainingRequest): Promise<TrainingRequest>
  /** Du plus récent au plus ancien. */
  list(): Promise<TrainingRequest[]>
  setMailStatus(id: string, mailStatus: MailStatus): Promise<TrainingRequest | null>
}

export type StoragePort = {
  commentStore: CommentStore
  clientNeedStore: ClientNeedStore
  trainingRequestStore: TrainingRequestStore
}

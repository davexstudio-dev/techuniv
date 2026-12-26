/** État d'envoi d'un mail associé à une demande (besoin client ou formation). */
export type MailDeliveryStatus = "pending" | "sent" | "failed" | "rate_limited"

export type CommentStatus = "pending" | "approved" | "rejected"

export type Comment = {
  id: string
  postSlug: string
  authorName: string
  authorEmail?: string
  body: string
  status: CommentStatus
  createdAt: string
}

/** Représentation publique d'un commentaire approuvé, sans adresse e-mail. */
export type PublicComment = Omit<Comment, "authorEmail">

export type CreateCommentInput = {
  postSlug: string
  authorName: string
  authorEmail?: string
  body: string
}

export interface CommentStore {
  create(input: CreateCommentInput): Promise<Comment>
  listApprovedByPost(postSlug: string): Promise<PublicComment[]>
  listPending(): Promise<Comment[]>
  findById(id: string): Promise<Comment | null>
  updateStatus(id: string, status: CommentStatus): Promise<Comment | null>
}

export type ProjectType =
  "site_vitrine" | "application_web" | "application_mobile" | "integration_api" | "autre"

export type BudgetTier = "moins_500k" | "500k_2m" | "2m_5m" | "plus_5m"

export type Deadline = "moins_2_semaines" | "environ_1_mois" | "environ_3_mois" | "flexible"

export type NeedPriority = "basse" | "normale" | "haute"

export type NeedFollowUpStatus =
  "nouveau" | "en_analyse" | "proposition_prete" | "proposition_envoyee"

export type ClientNeed = {
  id: string
  name: string
  email: string
  company?: string
  projectType: ProjectType
  description: string
  budgetTier: BudgetTier
  deadline: Deadline
  priority: NeedPriority
  mailStatus: MailDeliveryStatus
  followUpStatus: NeedFollowUpStatus
  internalNote: string
  createdAt: string
}

export type CreateClientNeedInput = {
  name: string
  email: string
  company?: string
  projectType: ProjectType
  description: string
  budgetTier: BudgetTier
  deadline: Deadline
  priority: NeedPriority
  mailStatus?: MailDeliveryStatus
}

export type UpdateClientNeedFollowUpInput = {
  followUpStatus: NeedFollowUpStatus
  internalNote: string
}

export interface ClientNeedStore {
  create(input: CreateClientNeedInput): Promise<ClientNeed>
  list(): Promise<ClientNeed[]>
  findById(id: string): Promise<ClientNeed | null>
  updateMailStatus(id: string, mailStatus: MailDeliveryStatus): Promise<ClientNeed | null>
  updateFollowUp(id: string, input: UpdateClientNeedFollowUpInput): Promise<ClientNeed | null>
}

export type TrainingFormat = "presentiel" | "en_ligne" | "hybride"

export type TrainingLevel = "debutant" | "intermediaire" | "avance"

export type TrainingPerspective =
  | "nouvelles_competences"
  | "insertion_professionnelle"
  | "reconversion"
  | "activite_independante"
  | "perfectionnement"
  | "autre"

export type TrainingRequest = {
  id: string
  name: string
  email: string
  format: TrainingFormat
  level: TrainingLevel
  perspectives: TrainingPerspective[]
  otherPerspectiveDetail?: string
  mailStatus: MailDeliveryStatus
  createdAt: string
}

export type CreateTrainingRequestInput = {
  name: string
  email: string
  format: TrainingFormat
  level: TrainingLevel
  perspectives: TrainingPerspective[]
  otherPerspectiveDetail?: string
  mailStatus?: MailDeliveryStatus
}

export interface TrainingRequestStore {
  create(input: CreateTrainingRequestInput): Promise<TrainingRequest>
  list(): Promise<TrainingRequest[]>
  findById(id: string): Promise<TrainingRequest | null>
  updateMailStatus(id: string, mailStatus: MailDeliveryStatus): Promise<TrainingRequest | null>
}

/** Port complet de stockage regroupant les trois sous-ports métier. */
export interface StoragePort {
  commentStore: CommentStore
  clientNeedStore: ClientNeedStore
  trainingRequestStore: TrainingRequestStore
}

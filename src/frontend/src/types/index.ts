export type MatchType = "BR" | "CS";

export type MatchStatus = "upcoming" | "live" | "completed" | "cancelled";

export type ParticipantStatus = "joined" | "completed" | "won" | "lost";

export type TxType = "credit" | "debit";

export type UserRole = "player" | "admin";

export interface PrizeStructure {
  first: number;
  second: number;
}

export interface UserProfile {
  id: string;
  name: string;
  uid: string;
  contact: string;
  role: UserRole;
  isActive: boolean;
  walletBalance: number;
  createdAt: number;
}

export interface Match {
  id: number;
  name: string;
  matchType: MatchType;
  entryFee: number;
  prizeStructure: PrizeStructure;
  startTime: number;
  status: MatchStatus;
  roomId: string | null;
  roomPassword: string | null;
  participantCount: number;
}

export interface Transaction {
  id: number;
  txType: TxType;
  amount: number;
  description: string;
  createdAt: number;
}

export interface JoinMatchParams {
  matchId: number;
  name: string;
  uid: string;
  contact: string;
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type Timestamp = bigint;
export interface PrizeStructure {
    first: bigint;
    second: bigint;
}
export interface ParticipantPublic {
    uid: string;
    status: ParticipantStatus;
    contact: string;
    userId: UserId;
    name: string;
    joinedAt: Timestamp;
    matchId: MatchId;
}
export interface MatchPublic {
    id: MatchId;
    matchType: MatchType;
    startTime: Timestamp;
    status: MatchStatus;
    name: string;
    prizeStructure: PrizeStructure;
    roomPassword?: string;
    participantCount: bigint;
    entryFee: bigint;
    roomId?: string;
}
export type MatchId = bigint;
export interface UserProfilePublic {
    id: UserId;
    uid: string;
    contact: string;
    name: string;
    createdAt: Timestamp;
    role: UserRole;
    isActive: boolean;
    walletBalance: bigint;
}
export interface Transaction {
    id: bigint;
    userId: UserId;
    description: string;
    timestamp: Timestamp;
    txType: TxType;
    balanceAfter: bigint;
    amount: bigint;
}
export enum MatchStatus {
    upcoming = "upcoming",
    cancelled = "cancelled",
    live = "live",
    completed = "completed"
}
export enum MatchType {
    BR = "BR",
    CS = "CS"
}
export enum ParticipantStatus {
    won = "won",
    lost = "lost",
    completed = "completed",
    joined = "joined"
}
export enum TxType {
    credit = "credit",
    debit = "debit"
}
export enum UserRole {
    admin = "admin",
    player = "player"
}
export enum Variant_ok_insufficientBalance_alreadyJoined_matchNotFound_matchNotJoinable {
    ok = "ok",
    insufficientBalance = "insufficientBalance",
    alreadyJoined = "alreadyJoined",
    matchNotFound = "matchNotFound",
    matchNotJoinable = "matchNotJoinable"
}
export enum Variant_ok_matchNotFound_alreadyCompleted_participantNotFound {
    ok = "ok",
    matchNotFound = "matchNotFound",
    alreadyCompleted = "alreadyCompleted",
    participantNotFound = "participantNotFound"
}
export interface backendInterface {
    addBalance(amount: bigint): Promise<{
        __kind__: "ok";
        ok: bigint;
    } | {
        __kind__: "userNotFound";
        userNotFound: null;
    }>;
    addMatch(name: string, matchType: MatchType, entryFee: bigint, prizeFirst: bigint, prizeSecond: bigint, startTime: Timestamp): Promise<MatchId>;
    getBalance(): Promise<bigint | null>;
    getMatch(matchId: MatchId): Promise<MatchPublic | null>;
    getMyMatchHistory(): Promise<Array<{
        match: MatchPublic;
        status: ParticipantStatus;
    }>>;
    getMyMatches(): Promise<Array<MatchPublic>>;
    getMyProfile(): Promise<UserProfilePublic | null>;
    getMyWinnings(): Promise<bigint>;
    getParticipants(matchId: MatchId): Promise<Array<ParticipantPublic>>;
    getRoomDetails(matchId: MatchId): Promise<{
        startTime: Timestamp;
        password: string;
        roomId: string;
    } | null>;
    getTransactionHistory(): Promise<Array<Transaction>>;
    getUserProfile(userId: UserId): Promise<UserProfilePublic | null>;
    joinMatch(matchId: MatchId, name: string, uid: string, contact: string): Promise<Variant_ok_insufficientBalance_alreadyJoined_matchNotFound_matchNotJoinable>;
    listMatches(matchType: MatchType | null): Promise<Array<MatchPublic>>;
    listUsers(): Promise<Array<UserProfilePublic>>;
    markWinners(matchId: MatchId, firstPlaceUserId: UserId, secondPlaceUserId: UserId): Promise<Variant_ok_matchNotFound_alreadyCompleted_participantNotFound>;
    registerUser(name: string, uid: string, contact: string): Promise<boolean>;
    setUserActive(targetId: UserId, isActive: boolean): Promise<boolean>;
    updateMatch(matchId: MatchId, name: string, entryFee: bigint, prizeFirst: bigint, prizeSecond: bigint, startTime: Timestamp, status: MatchStatus): Promise<boolean>;
    updateMyProfile(name: string, uid: string, contact: string): Promise<boolean>;
    uploadRoomDetails(matchId: MatchId, roomId: string, password: string): Promise<boolean>;
}

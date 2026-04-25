import { createActor } from "@/backend";
import type { Match, MatchType, Transaction, UserProfile } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Helper to normalize MatchType from backend variant
function normalizeMatchType(mt: { BR: null } | { CS: null }): MatchType {
  return "BR" in mt ? "BR" : "CS";
}

function normalizeStatus(
  s:
    | {
        upcoming: null;
      }
    | { live: null }
    | { completed: null }
    | { cancelled: null },
): Match["status"] {
  if ("upcoming" in s) return "upcoming";
  if ("live" in s) return "live";
  if ("completed" in s) return "completed";
  return "cancelled";
}

// biome-ignore lint/suspicious/noExplicitAny: actor from bindgen
function useBackendActor() {
  // biome-ignore lint/suspicious/noExplicitAny: actor from bindgen
  return useActor<any>(createActor as any);
}

export function useMyProfile() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserProfile | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMyProfile();
      if (!result || result.length === 0) return null;
      const p = result[0];
      return {
        id: p.id,
        name: p.name,
        uid: p.uid,
        contact: p.contact,
        role: "admin" in p.role ? "admin" : "player",
        isActive: p.isActive,
        walletBalance: Number(p.walletBalance),
        createdAt: Number(p.createdAt),
      } as UserProfile;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMatches(matchType?: MatchType) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Match[]>({
    queryKey: ["matches", matchType ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      const typeArg = matchType
        ? [matchType === "BR" ? { BR: null } : { CS: null }]
        : [];
      const results = await actor.listMatches(typeArg);
      return results.map(
        (m: {
          id: bigint;
          name: string;
          matchType: { BR: null } | { CS: null };
          entryFee: bigint;
          prizeStructure: { first: bigint; second: bigint };
          startTime: bigint;
          status:
            | { upcoming: null }
            | { live: null }
            | { completed: null }
            | { cancelled: null };
          roomId: [string] | [];
          roomPassword: [string] | [];
          participantCount: bigint;
        }) => ({
          id: Number(m.id),
          name: m.name,
          matchType: normalizeMatchType(m.matchType),
          entryFee: Number(m.entryFee),
          prizeStructure: {
            first: Number(m.prizeStructure.first),
            second: Number(m.prizeStructure.second),
          },
          startTime: Number(m.startTime),
          status: normalizeStatus(m.status),
          roomId: m.roomId.length > 0 ? m.roomId[0] : null,
          roomPassword: m.roomPassword.length > 0 ? m.roomPassword[0] : null,
          participantCount: Number(m.participantCount),
        }),
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMatch(id: number) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Match | null>({
    queryKey: ["match", id],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMatch(BigInt(id));
      if (!result || result.length === 0) return null;
      const m = result[0];
      return {
        id: Number(m.id),
        name: m.name,
        matchType: normalizeMatchType(m.matchType),
        entryFee: Number(m.entryFee),
        prizeStructure: {
          first: Number(m.prizeStructure.first),
          second: Number(m.prizeStructure.second),
        },
        startTime: Number(m.startTime),
        status: normalizeStatus(m.status),
        roomId: m.roomId.length > 0 ? m.roomId[0] : null,
        roomPassword: m.roomPassword.length > 0 ? m.roomPassword[0] : null,
        participantCount: Number(m.participantCount),
      } as Match;
    },
    enabled: !!actor && !isFetching && id > 0,
  });
}

export function useMyMatches() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Match[]>({
    queryKey: ["myMatches"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.getMyMatches();
      return results.map(
        (m: {
          id: bigint;
          name: string;
          matchType: { BR: null } | { CS: null };
          entryFee: bigint;
          prizeStructure: { first: bigint; second: bigint };
          startTime: bigint;
          status:
            | { upcoming: null }
            | { live: null }
            | { completed: null }
            | { cancelled: null };
          roomId: [string] | [];
          roomPassword: [string] | [];
          participantCount: bigint;
        }) => ({
          id: Number(m.id),
          name: m.name,
          matchType: normalizeMatchType(m.matchType),
          entryFee: Number(m.entryFee),
          prizeStructure: {
            first: Number(m.prizeStructure.first),
            second: Number(m.prizeStructure.second),
          },
          startTime: Number(m.startTime),
          status: normalizeStatus(m.status),
          roomId: m.roomId.length > 0 ? m.roomId[0] : null,
          roomPassword: m.roomPassword.length > 0 ? m.roomPassword[0] : null,
          participantCount: Number(m.participantCount),
        }),
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyTransactions() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Transaction[]>({
    queryKey: ["myTransactions"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.getMyTransactions();
      return results.map(
        (t: {
          id: bigint;
          txType: { credit: null } | { debit: null };
          amount: bigint;
          description: string;
          createdAt: bigint;
        }) => ({
          id: Number(t.id),
          txType: "credit" in t.txType ? "credit" : "debit",
          amount: Number(t.amount),
          description: t.description,
          createdAt: Number(t.createdAt),
        }),
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWalletBalance() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<number>({
    queryKey: ["walletBalance"],
    queryFn: async () => {
      if (!actor) return 0;
      const result = await actor.getMyWalletBalance();
      if (!result || result.length === 0) return 0;
      return Number(result[0]);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyWinnings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<number>({
    queryKey: ["myWinnings"],
    queryFn: async () => {
      if (!actor) return 0;
      const result = await actor.getMyWinnings();
      return Number(result);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegisterUser() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      uid,
      contact,
    }: { name: string; uid: string; contact: string }) => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.registerUser(name, uid, contact);
      if (!ok) throw new Error("Registration failed");
      return ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

export function useUpdateProfile() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      uid,
      contact,
    }: { name: string; uid: string; contact: string }) => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.updateMyProfile(name, uid, contact);
      if (!ok) throw new Error("Update failed");
      return ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });
}

export function useJoinMatch() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      matchId,
      name,
      uid,
      contact,
    }: {
      matchId: number;
      name: string;
      uid: string;
      contact: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.joinMatch(BigInt(matchId), name, uid, contact);
      if ("err" in result) throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myMatches"] });
      qc.invalidateQueries({ queryKey: ["walletBalance"] });
      qc.invalidateQueries({ queryKey: ["matches"] });
    },
  });
}

export function useAddBalance() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (amount: number) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.addBalance(BigInt(amount));
      if ("err" in result) throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["walletBalance"] });
      qc.invalidateQueries({ queryKey: ["myTransactions"] });
    },
  });
}

export function useAdminListUsers() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<UserProfile[]>({
    queryKey: ["adminUsers"],
    queryFn: async () => {
      if (!actor) return [];
      const results = await actor.adminListUsers();
      return results.map(
        (p: {
          id: string;
          name: string;
          uid: string;
          contact: string;
          role: { admin: null } | { player: null };
          isActive: boolean;
          walletBalance: bigint;
          createdAt: bigint;
        }) => ({
          id: p.id,
          name: p.name,
          uid: p.uid,
          contact: p.contact,
          role: "admin" in p.role ? "admin" : "player",
          isActive: p.isActive,
          walletBalance: Number(p.walletBalance),
          createdAt: Number(p.createdAt),
        }),
      );
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminAddMatch() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      name: string;
      matchType: MatchType;
      entryFee: number;
      prize1: number;
      prize2: number;
      startTime: number;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminAddMatch(
        params.name,
        params.matchType === "BR" ? { BR: null } : { CS: null },
        BigInt(params.entryFee),
        BigInt(params.prize1),
        BigInt(params.prize2),
        BigInt(params.startTime),
      );
      if ("err" in result) throw new Error(result.err);
      return Number(result.ok);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["matches"] });
    },
  });
}

export function useAdminUploadRoomDetails() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      matchId,
      roomId,
      password,
    }: {
      matchId: number;
      roomId: string;
      password: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const ok = await actor.adminUploadRoomDetails(
        BigInt(matchId),
        roomId,
        password,
      );
      if (!ok) throw new Error("Failed to upload room details");
      return ok;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["match", vars.matchId] });
      qc.invalidateQueries({ queryKey: ["matches"] });
    },
  });
}

export function useAdminMarkWinners() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      matchId,
      first,
      second,
    }: {
      matchId: number;
      first: string;
      second: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminMarkWinners(
        BigInt(matchId),
        first,
        second,
      );
      if ("err" in result) throw new Error(result.err);
      return result;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["matches"] });
      qc.invalidateQueries({ queryKey: ["adminUsers"] });
    },
  });
}

export function useAdminSetUserActive() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      targetId,
      isActive,
    }: { targetId: string; isActive: boolean }) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminSetUserActive(targetId, isActive);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["adminUsers"] });
    },
  });
}

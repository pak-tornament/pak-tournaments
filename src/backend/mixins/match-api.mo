import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import MatchTypes "../types/match";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";
import MatchLib "../lib/match";
import UserLib "../lib/user";

mixin (
  matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
  participants : Map.Map<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>,
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  transactions : List.List<WalletTypes.Transaction>,
  matchIdRef : { var n : Nat },
  txIdRef : { var n : Nat },
) {
  // Explicit compare for tuple key (UserId, MatchId)
  func compareParticipantKey(a : (CommonTypes.UserId, CommonTypes.MatchId), b : (CommonTypes.UserId, CommonTypes.MatchId)) : Order.Order {
    let cmpUser = Principal.compare(a.0, b.0);
    if (cmpUser != #equal) { cmpUser } else { Nat.compare(a.1, b.1) };
  };
  // List matches, optionally filtered by type
  public shared query ({ caller }) func listMatches(
    matchType : ?CommonTypes.MatchType,
  ) : async [MatchTypes.MatchPublic] {
    MatchLib.listMatches(matches, matchType);
  };

  // Get a single match by ID
  public shared query ({ caller }) func getMatch(
    matchId : CommonTypes.MatchId,
  ) : async ?MatchTypes.MatchPublic {
    MatchLib.getMatch(matches, matchId);
  };

  // User joins a match (deducts wallet, records participant)
  public shared ({ caller }) func joinMatch(
    matchId : CommonTypes.MatchId,
    name : Text,
    uid : Text,
    contact : Text,
  ) : async { #ok; #insufficientBalance; #alreadyJoined; #matchNotFound; #matchNotJoinable } {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous caller not allowed") };
    switch (MatchLib.joinMatch(matches, participants, users, transactions, txIdRef.n, caller, matchId, name, uid, contact)) {
      case (#ok(newTxId)) {
        txIdRef.n := newTxId;
        #ok;
      };
      case (#insufficientBalance) { #insufficientBalance };
      case (#alreadyJoined) { #alreadyJoined };
      case (#matchNotFound) { #matchNotFound };
      case (#matchNotJoinable) { #matchNotJoinable };
    };
  };

  // Get room details for a match the user has joined
  public shared query ({ caller }) func getRoomDetails(
    matchId : CommonTypes.MatchId,
  ) : async ?{ roomId : Text; password : Text; startTime : CommonTypes.Timestamp } {
    // Only reveal if the user has joined the match
    switch (participants.get(compareParticipantKey, (caller, matchId))) {
      case null { null };
      case (?_) {
        switch (matches.get(matchId)) {
          case null { null };
          case (?m) {
            switch (m.roomDetails) {
              case null { null };
              case (?rd) {
                ?{ roomId = rd.roomId; password = rd.password; startTime = m.startTime };
              };
            };
          };
        };
      };
    };
  };

  // Get all matches the current user has joined
  public shared query ({ caller }) func getMyMatches() : async [MatchTypes.MatchPublic] {
    MatchLib.getUserMatches(participants, matches, caller);
  };

  // Get current user's match history (completed matches)
  public shared query ({ caller }) func getMyMatchHistory() : async [{ match_ : MatchTypes.MatchPublic; status : CommonTypes.ParticipantStatus }] {
    participants.values()
      .filter(func(p) {
        Principal.equal(p.userId, caller) and (p.status == #completed or p.status == #won or p.status == #lost)
      })
      .filterMap<MatchTypes.Participant, { match_ : MatchTypes.MatchPublic; status : CommonTypes.ParticipantStatus }>(func(p) {
        switch (matches.get(p.matchId)) {
          case (?m) { ?{ match_ = MatchLib.toPublic(m); status = p.status } };
          case null { null };
        };
      })
      .toArray();
  };

  // Admin: add a new match
  public shared ({ caller }) func addMatch(
    name : Text,
    matchType : CommonTypes.MatchType,
    entryFee : Nat,
    prizeFirst : Nat,
    prizeSecond : Nat,
    startTime : CommonTypes.Timestamp,
  ) : async CommonTypes.MatchId {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    let (newNextId, matchId) = MatchLib.addMatch(matches, matchIdRef.n, name, matchType, entryFee, prizeFirst, prizeSecond, startTime);
    matchIdRef.n := newNextId;
    matchId;
  };

  // Admin: edit an existing match
  public shared ({ caller }) func updateMatch(
    matchId : CommonTypes.MatchId,
    name : Text,
    entryFee : Nat,
    prizeFirst : Nat,
    prizeSecond : Nat,
    startTime : CommonTypes.Timestamp,
    status : CommonTypes.MatchStatus,
  ) : async Bool {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    MatchLib.updateMatch(matches, users, caller, matchId, name, entryFee, prizeFirst, prizeSecond, startTime, status);
  };

  // Admin: upload room ID and password for a match
  public shared ({ caller }) func uploadRoomDetails(
    matchId : CommonTypes.MatchId,
    roomId : Text,
    password : Text,
  ) : async Bool {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    MatchLib.uploadRoomDetails(matches, matchId, roomId, password);
  };

  // Admin: mark 1st and 2nd place winners; credits prizes to wallets
  public shared ({ caller }) func markWinners(
    matchId : CommonTypes.MatchId,
    firstPlaceUserId : CommonTypes.UserId,
    secondPlaceUserId : CommonTypes.UserId,
  ) : async { #ok; #matchNotFound; #participantNotFound; #alreadyCompleted } {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    switch (MatchLib.markWinners(matches, participants, users, transactions, txIdRef.n, matchId, firstPlaceUserId, secondPlaceUserId)) {
      case (#ok(newTxId)) {
        txIdRef.n := newTxId;
        #ok;
      };
      case (#matchNotFound) { #matchNotFound };
      case (#participantNotFound) { #participantNotFound };
      case (#alreadyCompleted) { #alreadyCompleted };
    };
  };

  // Admin: list participants for a match
  public shared query ({ caller }) func getParticipants(
    matchId : CommonTypes.MatchId,
  ) : async [MatchTypes.ParticipantPublic] {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    MatchLib.getParticipants(participants, matchId);
  };
};

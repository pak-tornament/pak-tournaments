import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import CommonTypes "../types/common";
import MatchTypes "../types/match";
import UserTypes "../types/user";
import WalletLib "../lib/wallet";
import WalletTypes "../types/wallet";

module {
  // Explicit compare for tuple key (UserId, MatchId) = (Principal, Nat)
  func compareParticipantKey(a : (CommonTypes.UserId, CommonTypes.MatchId), b : (CommonTypes.UserId, CommonTypes.MatchId)) : Order.Order {
    let cmpUser = Principal.compare(a.0, b.0);
    if (cmpUser != #equal) { cmpUser } else { Nat.compare(a.1, b.1) };
  };
  // Seeds 3 BR and 3 CS matches. Returns the new nextMatchId.
  public func initDefaultMatches(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    nextMatchId : Nat,
  ) : Nat {
    // Only seed if no matches exist yet
    if (matches.size() > 0) { return nextMatchId };

    let now = Time.now();
    // 1 hour in nanoseconds
    let hour : Int = 3_600_000_000_000;

    let defaults : [(Text, CommonTypes.MatchType, Nat, Nat, Nat, Int)] = [
      ("BR Match #1", #BR, 30, 300, 150, now + hour * 2),
      ("BR Match #2", #BR, 30, 300, 150, now + hour * 4),
      ("BR Match #3", #BR, 30, 300, 150, now + hour * 6),
      ("CS Match #1", #CS, 50, 200, 100, now + hour * 3),
      ("CS Match #2", #CS, 50, 200, 100, now + hour * 5),
      ("CS Match #3", #CS, 50, 200, 100, now + hour * 7),
    ];

    var id = nextMatchId;
    for ((name, matchType, entryFee, prizeFirst, prizeSecond, startTime) in defaults.values()) {
      let m : MatchTypes.Match = {
        id;
        var name;
        matchType;
        var entryFee;
        var prizeStructure = { first = prizeFirst; second = prizeSecond };
        var startTime;
        var status = #upcoming;
        var roomDetails = null;
        var participantCount = 0;
      };
      matches.add(id, m);
      id += 1;
    };
    id;
  };

  public func listMatches(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    matchType : ?CommonTypes.MatchType,
  ) : [MatchTypes.MatchPublic] {
    let all = matches.values().map(func(m) { toPublic(m) });
    switch (matchType) {
      case (?mt) {
        all.filter(func(m) { m.matchType == mt }).toArray();
      };
      case null { all.toArray() };
    };
  };

  public func getMatch(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    id : CommonTypes.MatchId,
  ) : ?MatchTypes.MatchPublic {
    switch (matches.get(id)) {
      case (?m) { ?toPublic(m) };
      case null { null };
    };
  };

  public func addMatch(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    nextMatchId : Nat,
    name : Text,
    matchType : CommonTypes.MatchType,
    entryFee : Nat,
    prizeFirst : Nat,
    prizeSecond : Nat,
    startTime : CommonTypes.Timestamp,
  ) : (Nat, CommonTypes.MatchId) {
    let id = nextMatchId;
    let m : MatchTypes.Match = {
      id;
      var name;
      matchType;
      var entryFee;
      var prizeStructure = { first = prizeFirst; second = prizeSecond };
      var startTime;
      var status = #upcoming;
      var roomDetails = null;
      var participantCount = 0;
    };
    matches.add(id, m);
    (nextMatchId + 1, id);
  };

  public func updateMatch(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    adminUsers : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    adminId : CommonTypes.UserId,
    id : CommonTypes.MatchId,
    name : Text,
    entryFee : Nat,
    prizeFirst : Nat,
    prizeSecond : Nat,
    startTime : CommonTypes.Timestamp,
    status : CommonTypes.MatchStatus,
  ) : Bool {
    switch (matches.get(id)) {
      case (?m) {
        m.name := name;
        m.entryFee := entryFee;
        m.prizeStructure := { first = prizeFirst; second = prizeSecond };
        m.startTime := startTime;
        m.status := status;
        true;
      };
      case null { false };
    };
  };

  public func uploadRoomDetails(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    id : CommonTypes.MatchId,
    roomId : Text,
    password : Text,
  ) : Bool {
    switch (matches.get(id)) {
      case (?m) {
        switch (m.roomDetails) {
          case (?rd) {
            rd.roomId := roomId;
            rd.password := password;
          };
          case null {
            m.roomDetails := ?{ var roomId; var password };
          };
        };
        true;
      };
      case null { false };
    };
  };

  public func joinMatch(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    participants : Map.Map<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>,
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    transactions : List.List<WalletTypes.Transaction>,
    nextTxId : Nat,
    userId : CommonTypes.UserId,
    matchId : CommonTypes.MatchId,
    name : Text,
    uid : Text,
    contact : Text,
  ) : { #ok : Nat; #insufficientBalance; #alreadyJoined; #matchNotFound; #matchNotJoinable } {
    switch (matches.get(matchId)) {
      case null { return #matchNotFound };
      case (?m) {
        if (m.status != #upcoming) { return #matchNotJoinable };
        // Check duplicate entry
        switch (participants.get(compareParticipantKey, (userId, matchId))) {
          case (?_) { return #alreadyJoined };
          case null {};
        };
        // Deduct entry fee
        switch (WalletLib.deductBalance(users, transactions, nextTxId, userId, m.entryFee, "Entry fee: " # m.name)) {
          case (#insufficientBalance) { return #insufficientBalance };
          case (#userNotFound) { return #insufficientBalance };
          case (#ok(newTxId, _)) {
            let participant : MatchTypes.Participant = {
              userId;
              matchId;
              var name;
              var uid;
              var contact;
              var status = #joined;
              joinedAt = Time.now();
            };
            participants.add(compareParticipantKey, (userId, matchId), participant);
            m.participantCount += 1;
            #ok(newTxId);
          };
        };
      };
    };
  };

  public func getParticipants(
    participants : Map.Map<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>,
    matchId : CommonTypes.MatchId,
  ) : [MatchTypes.ParticipantPublic] {
    participants.values()
      .filter(func(p) { p.matchId == matchId })
      .map<MatchTypes.Participant, MatchTypes.ParticipantPublic>(func(p) { participantToPublic(p) })
      .toArray();
  };

  public func getUserMatches(
    participants : Map.Map<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>,
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    userId : CommonTypes.UserId,
  ) : [MatchTypes.MatchPublic] {
    participants.values()
      .filter(func(p) { Principal.equal(p.userId, userId) })
      .filterMap<MatchTypes.Participant, MatchTypes.MatchPublic>(func(p) {
        switch (matches.get(p.matchId)) {
          case (?m) { ?toPublic(m) };
          case null { null };
        };
      })
      .toArray();
  };

  public func markWinners(
    matches : Map.Map<CommonTypes.MatchId, MatchTypes.Match>,
    participants : Map.Map<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>,
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    transactions : List.List<WalletTypes.Transaction>,
    nextTxId : Nat,
    matchId : CommonTypes.MatchId,
    firstPlaceUserId : CommonTypes.UserId,
    secondPlaceUserId : CommonTypes.UserId,
  ) : { #ok : Nat; #matchNotFound; #participantNotFound; #alreadyCompleted } {
    switch (matches.get(matchId)) {
      case null { return #matchNotFound };
      case (?m) {
        if (m.status == #completed) { return #alreadyCompleted };
        // Validate both participants are in the match
        switch (participants.get(compareParticipantKey, (firstPlaceUserId, matchId))) {
          case null { return #participantNotFound };
          case (?p1) {
              switch (participants.get(compareParticipantKey, (secondPlaceUserId, matchId))) {
              case null { return #participantNotFound };
              case (?p2) {
                // Credit prizes — chain txId
                var txId = nextTxId;
                let prizeFirst = m.prizeStructure.first;
                let prizeSecond = m.prizeStructure.second;

                switch (WalletLib.creditBalance(users, transactions, txId, firstPlaceUserId, prizeFirst, "Prize: 1st place - " # m.name)) {
                  case (#ok(newId, _)) { txId := newId };
                  case (#userNotFound) {};
                };
                switch (WalletLib.creditBalance(users, transactions, txId, secondPlaceUserId, prizeSecond, "Prize: 2nd place - " # m.name)) {
                  case (#ok(newId, _)) { txId := newId };
                  case (#userNotFound) {};
                };

                // Update participant statuses
                p1.status := #won;
                p2.status := #won;

                // Mark all other participants as lost
                participants.values().forEach(func(p) {
                  if (p.matchId == matchId and p.status == #joined) {
                    p.status := #lost;
                  };
                });

                // Mark match completed
                m.status := #completed;
                #ok(txId);
              };
            };
          };
        };
      };
    };
  };

  public func toPublic(match : MatchTypes.Match) : MatchTypes.MatchPublic {
    let (roomId, roomPassword) = switch (match.roomDetails) {
      case (?rd) { (?rd.roomId, ?rd.password) };
      case null { (null, null) };
    };
    {
      id = match.id;
      name = match.name;
      matchType = match.matchType;
      entryFee = match.entryFee;
      prizeStructure = match.prizeStructure;
      startTime = match.startTime;
      status = match.status;
      roomId;
      roomPassword;
      participantCount = match.participantCount;
    };
  };

  func participantToPublic(p : MatchTypes.Participant) : MatchTypes.ParticipantPublic {
    {
      userId = p.userId;
      matchId = p.matchId;
      name = p.name;
      uid = p.uid;
      contact = p.contact;
      status = p.status;
      joinedAt = p.joinedAt;
    };
  };
};

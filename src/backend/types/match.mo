import Common "common";

module {
  public type PrizeStructure = {
    first : Nat;
    second : Nat;
  };

  public type RoomDetails = {
    var roomId : Text;
    var password : Text;
  };

  public type Match = {
    id : Common.MatchId;
    var name : Text;
    matchType : Common.MatchType;
    var entryFee : Nat;
    var prizeStructure : PrizeStructure;
    var startTime : Common.Timestamp;
    var status : Common.MatchStatus;
    var roomDetails : ?RoomDetails;
    var participantCount : Nat;
  };

  // Shared (no var fields) version for API boundary
  public type MatchPublic = {
    id : Common.MatchId;
    name : Text;
    matchType : Common.MatchType;
    entryFee : Nat;
    prizeStructure : PrizeStructure;
    startTime : Common.Timestamp;
    status : Common.MatchStatus;
    roomId : ?Text;
    roomPassword : ?Text;
    participantCount : Nat;
  };

  public type Participant = {
    userId : Common.UserId;
    matchId : Common.MatchId;
    var name : Text;
    var uid : Text;
    var contact : Text;
    var status : Common.ParticipantStatus;
    joinedAt : Common.Timestamp;
  };

  public type ParticipantPublic = {
    userId : Common.UserId;
    matchId : Common.MatchId;
    name : Text;
    uid : Text;
    contact : Text;
    status : Common.ParticipantStatus;
    joinedAt : Common.Timestamp;
  };
};

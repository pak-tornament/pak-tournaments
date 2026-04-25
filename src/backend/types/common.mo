import Time "mo:core/Time";

module {
  public type UserId = Principal;
  public type MatchId = Nat;
  public type Timestamp = Time.Time;

  public type MatchType = { #BR; #CS };
  public type MatchStatus = { #upcoming; #live; #completed; #cancelled };
  public type ParticipantStatus = { #joined; #completed; #won; #lost };

  public type TxType = { #credit; #debit };
};

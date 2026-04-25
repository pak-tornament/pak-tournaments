import Common "common";

module {
  public type UserRole = { #player; #admin };

  public type UserProfile = {
    id : Common.UserId;
    var name : Text;
    var uid : Text;        // Free Fire in-game UID
    var contact : Text;
    var role : UserRole;
    var isActive : Bool;
    var walletBalance : Nat;
    createdAt : Common.Timestamp;
  };

  // Shared (no var fields) version for API boundary
  public type UserProfilePublic = {
    id : Common.UserId;
    name : Text;
    uid : Text;
    contact : Text;
    role : UserRole;
    isActive : Bool;
    walletBalance : Nat;
    createdAt : Common.Timestamp;
  };
};

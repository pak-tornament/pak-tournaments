import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";

module {
  public func createProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    id : CommonTypes.UserId,
    name : Text,
    uid : Text,
    contact : Text,
  ) : Bool {
    // If profile already exists, do not overwrite
    switch (users.get(id)) {
      case (?_) { false };
      case null {
        // First user becomes admin
        let role : UserTypes.UserRole = if (users.size() == 0) { #admin } else { #player };
        let profile : UserTypes.UserProfile = {
          id;
          var name;
          var uid;
          var contact;
          var role;
          var isActive = true;
          var walletBalance = 0;
          createdAt = Time.now();
        };
        users.add(id, profile);
        true;
      };
    };
  };

  public func getProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    id : CommonTypes.UserId,
  ) : ?UserTypes.UserProfilePublic {
    switch (users.get(id)) {
      case (?p) { ?toPublic(p) };
      case null { null };
    };
  };

  public func updateProfile(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    id : CommonTypes.UserId,
    name : Text,
    uid : Text,
    contact : Text,
  ) : Bool {
    switch (users.get(id)) {
      case (?profile) {
        profile.name := name;
        profile.uid := uid;
        profile.contact := contact;
        true;
      };
      case null { false };
    };
  };

  public func isAdmin(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    id : CommonTypes.UserId,
  ) : Bool {
    switch (users.get(id)) {
      case (?profile) { profile.role == #admin };
      case null { false };
    };
  };

  public func listUsers(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  ) : [UserTypes.UserProfilePublic] {
    let iter = users.values();
    let mapped = iter.map(func(p) { toPublic(p) });
    mapped.toArray();
  };

  public func setUserActive(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    adminId : CommonTypes.UserId,
    targetId : CommonTypes.UserId,
    isActive : Bool,
  ) : Bool {
    if (not isAdmin(users, adminId)) { return false };
    switch (users.get(targetId)) {
      case (?profile) {
        profile.isActive := isActive;
        true;
      };
      case null { false };
    };
  };

  public func toPublic(profile : UserTypes.UserProfile) : UserTypes.UserProfilePublic {
    {
      id = profile.id;
      name = profile.name;
      uid = profile.uid;
      contact = profile.contact;
      role = profile.role;
      isActive = profile.isActive;
      walletBalance = profile.walletBalance;
      createdAt = profile.createdAt;
    };
  };
};

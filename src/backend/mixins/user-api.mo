import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";
import UserLib "../lib/user";

mixin (
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  transactions : List.List<WalletTypes.Transaction>,
) {
  // Register or update a user profile
  public shared ({ caller }) func registerUser(
    name : Text,
    uid : Text,
    contact : Text,
  ) : async Bool {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous caller not allowed") };
    // Try create; if already exists, update instead
    if (not UserLib.createProfile(users, caller, name, uid, contact)) {
      ignore UserLib.updateProfile(users, caller, name, uid, contact);
    };
    true;
  };

  // Get current user's own profile
  public shared query ({ caller }) func getMyProfile() : async ?UserTypes.UserProfilePublic {
    UserLib.getProfile(users, caller);
  };

  // Update current user's profile
  public shared ({ caller }) func updateMyProfile(
    name : Text,
    uid : Text,
    contact : Text,
  ) : async Bool {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous caller not allowed") };
    UserLib.updateProfile(users, caller, name, uid, contact);
  };

  // Admin: list all users
  public shared query ({ caller }) func listUsers() : async [UserTypes.UserProfilePublic] {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    UserLib.listUsers(users);
  };

  // Admin: activate or deactivate a user
  public shared ({ caller }) func setUserActive(
    targetId : CommonTypes.UserId,
    isActive : Bool,
  ) : async Bool {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    UserLib.setUserActive(users, caller, targetId, isActive);
  };

  // Admin: get a specific user's profile
  public shared query ({ caller }) func getUserProfile(
    userId : CommonTypes.UserId,
  ) : async ?UserTypes.UserProfilePublic {
    if (not UserLib.isAdmin(users, caller)) { Runtime.trap("Admin only") };
    UserLib.getProfile(users, userId);
  };
};

import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";
import WalletLib "../lib/wallet";

mixin (
  users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
  transactions : List.List<WalletTypes.Transaction>,
  txIdRef : { var n : Nat },
) {
  // Get current user's wallet balance
  public shared query ({ caller }) func getBalance() : async ?Nat {
    WalletLib.getBalance(users, caller);
  };

  // Request to add balance (manual payment confirmation flow)
  public shared ({ caller }) func addBalance(amount : Nat) : async { #ok : Nat; #userNotFound } {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous caller not allowed") };
    switch (WalletLib.addBalance(users, transactions, txIdRef.n, caller, amount)) {
      case (#ok(newTxId, newBalance)) {
        txIdRef.n := newTxId;
        #ok(newBalance);
      };
      case (#userNotFound) { #userNotFound };
    };
  };

  // Get current user's full transaction history
  public shared query ({ caller }) func getTransactionHistory() : async [WalletTypes.Transaction] {
    WalletLib.getTransactionHistory(transactions, caller);
  };

  // Get current user's total winnings (sum of prize credits)
  public shared query ({ caller }) func getMyWinnings() : async Nat {
    WalletLib.getUserWinnings(transactions, caller);
  };
};

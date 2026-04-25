import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import UserTypes "../types/user";
import WalletTypes "../types/wallet";

module {
  public func getBalance(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    userId : CommonTypes.UserId,
  ) : ?Nat {
    switch (users.get(userId)) {
      case (?profile) { ?profile.walletBalance };
      case null { null };
    };
  };

  public func addBalance(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    transactions : List.List<WalletTypes.Transaction>,
    nextTxId : Nat,
    userId : CommonTypes.UserId,
    amount : Nat,
  ) : { #ok : (Nat, Nat); #userNotFound } {
    switch (users.get(userId)) {
      case (?profile) {
        profile.walletBalance += amount;
        let tx : WalletTypes.Transaction = {
          id = nextTxId;
          userId;
          txType = #credit;
          amount;
          description = "Balance top-up";
          timestamp = Time.now();
          balanceAfter = profile.walletBalance;
        };
        transactions.add(tx);
        #ok(nextTxId + 1, profile.walletBalance);
      };
      case null { #userNotFound };
    };
  };

  public func deductBalance(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    transactions : List.List<WalletTypes.Transaction>,
    nextTxId : Nat,
    userId : CommonTypes.UserId,
    amount : Nat,
    description : Text,
  ) : { #ok : (Nat, Nat); #insufficientBalance; #userNotFound } {
    switch (users.get(userId)) {
      case (?profile) {
        if (profile.walletBalance < amount) {
          return #insufficientBalance;
        };
        profile.walletBalance -= amount;
        let tx : WalletTypes.Transaction = {
          id = nextTxId;
          userId;
          txType = #debit;
          amount;
          description;
          timestamp = Time.now();
          balanceAfter = profile.walletBalance;
        };
        transactions.add(tx);
        #ok(nextTxId + 1, profile.walletBalance);
      };
      case null { #userNotFound };
    };
  };

  public func creditBalance(
    users : Map.Map<CommonTypes.UserId, UserTypes.UserProfile>,
    transactions : List.List<WalletTypes.Transaction>,
    nextTxId : Nat,
    userId : CommonTypes.UserId,
    amount : Nat,
    description : Text,
  ) : { #ok : (Nat, Nat); #userNotFound } {
    switch (users.get(userId)) {
      case (?profile) {
        profile.walletBalance += amount;
        let tx : WalletTypes.Transaction = {
          id = nextTxId;
          userId;
          txType = #credit;
          amount;
          description;
          timestamp = Time.now();
          balanceAfter = profile.walletBalance;
        };
        transactions.add(tx);
        #ok(nextTxId + 1, profile.walletBalance);
      };
      case null { #userNotFound };
    };
  };

  public func getTransactionHistory(
    transactions : List.List<WalletTypes.Transaction>,
    userId : CommonTypes.UserId,
  ) : [WalletTypes.Transaction] {
    transactions.filter(func(tx) { Principal.equal(tx.userId, userId) }).toArray();
  };

  public func getUserWinnings(
    transactions : List.List<WalletTypes.Transaction>,
    userId : CommonTypes.UserId,
  ) : Nat {
    transactions.foldLeft<Nat, WalletTypes.Transaction>(
      0,
      func(acc, tx) {
        if (Principal.equal(tx.userId, userId) and tx.txType == #credit and tx.description.startsWith(#text "Prize")) {
          acc + tx.amount;
        } else {
          acc;
        };
      },
    );
  };
};

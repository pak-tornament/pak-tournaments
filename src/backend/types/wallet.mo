import Common "common";

module {
  public type Transaction = {
    id : Nat;
    userId : Common.UserId;
    txType : Common.TxType;
    amount : Nat;
    description : Text;
    timestamp : Common.Timestamp;
    balanceAfter : Nat;
  };
};

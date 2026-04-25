import List "mo:core/List";
import Map "mo:core/Map";
import CommonTypes "types/common";
import MatchTypes "types/match";
import UserTypes "types/user";
import WalletTypes "types/wallet";
import UserApi "mixins/user-api";
import MatchApi "mixins/match-api";
import WalletApi "mixins/wallet-api";
import MatchLib "lib/match";

actor {
  // --- Stable State ---
  let users = Map.empty<CommonTypes.UserId, UserTypes.UserProfile>();
  let matches = Map.empty<CommonTypes.MatchId, MatchTypes.Match>();
  let participants = Map.empty<(CommonTypes.UserId, CommonTypes.MatchId), MatchTypes.Participant>();
  let transactions = List.empty<WalletTypes.Transaction>();
  let matchIdRef = { var n : Nat = MatchLib.initDefaultMatches(matches, 1) };
  let txIdRef = { var n : Nat = 1 };

  // --- Mixins ---
  include UserApi(users, transactions);
  include MatchApi(matches, participants, users, transactions, matchIdRef, txIdRef);
  include WalletApi(users, transactions, txIdRef);
};

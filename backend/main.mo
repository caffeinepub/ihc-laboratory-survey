import Nat "mo:core/Nat";
import List "mo:core/List";
import Time "mo:core/Time";

actor {
  var nextResponseId = 0;

  type Q1Response = {
    manually : Bool;
    spreadsheet : Bool;
    dataEntryService : Bool;
  };

  type UserInfo = {
    name : Text;
    designation : Text;
    contactNumber : Text;
  };

  type SurveyResponse = {
    id : Nat;
    timestamp : Time.Time;
    userInfo : UserInfo;
    q1 : Q1Response;
    // Other 23 questions would go here.
  };

  let responses = List.empty<SurveyResponse>();

  public shared ({ caller }) func submitResponse(userInfo : UserInfo, q1 : Q1Response) : async () {
    let newResponse : SurveyResponse = {
      id = nextResponseId;
      timestamp = Time.now();
      userInfo;
      q1;
    };

    responses.add(newResponse);
    nextResponseId += 1;
  };

  public query ({ caller }) func getAllResponses() : async [SurveyResponse] {
    responses.toArray();
  };
};

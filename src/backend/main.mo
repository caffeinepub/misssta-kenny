import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";

actor {
  type ContactForm = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  var visitorCount = 0;

  let inquiryMap = Map.empty<Time.Time, ContactForm>();

  func addInquiry(form : ContactForm) : () {
    inquiryMap.add(form.timestamp, form);
  };

  func getInquiry(timestamp : Time.Time) : ContactForm {
    switch (inquiryMap.get(timestamp)) {
      case (null) { Runtime.trap("Inquiry does not exist") };
      case (?contactForm) { contactForm };
    };
  };

  public type CreateContactForm = {
    name : Text;
    email : Text;
    message : Text;
  };

  public shared ({ caller }) func submitInquiry(form : CreateContactForm) : async () {
    let newForm : ContactForm = {
      name = form.name;
      email = form.email;
      message = form.message;
      timestamp = Time.now();
    };
    addInquiry(newForm);
  };

  public query func getAllInquiries() : async [ContactForm] {
    inquiryMap.toArray().map(func(entry) { entry.1 });
  };

  public shared ({ caller }) func recordVisit() : async Nat {
    visitorCount += 1;
    visitorCount;
  };

  public query ({ caller }) func getVisitorCount() : async Nat {
    visitorCount;
  };
};

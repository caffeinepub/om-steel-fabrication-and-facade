import Map "mo:core/Map";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Combine the storage blob and authorization mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // User profile type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Implement persistent photo gallery
  type PhotoMeta = {
    id : Text;
    blob : Storage.ExternalBlob; // External file reference
    contentType : Text;
    createdAt : Int;
  };

  let photos = Map.empty<Text, PhotoMeta>();

  // Protected photo upload (admin only)
  public shared ({ caller }) func savePhoto(id : Text, contentType : Text, blob : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload photos");
    };
    let photo : PhotoMeta = {
      id;
      contentType;
      createdAt = Time.now();
      blob;
    };
    photos.add(id, photo);
  };

  // Protected photo deletion (admin only)
  public shared ({ caller }) func deletePhoto(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete photos");
    };
    ignore photos.remove(id);
  };

  // Fetch all photos for gallery display (public)
  public query func getAllPhotos() : async [PhotoMeta] {
    photos.values().toArray();
  };

  // Fetch single image by id (public)
  public query func getPhoto(imageId : Text) : async ?PhotoMeta {
    photos.get(imageId);
  };
};

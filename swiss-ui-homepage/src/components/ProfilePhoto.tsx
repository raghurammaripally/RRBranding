import React from "react";

export default function ProfilePhoto() {
  return (
    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-gray-100 shadow-lg flex items-center justify-center">
      {/* Replace src with your profile image */}
      <img src="/profile.jpg" alt="Profile" className="object-cover w-full h-full" />
    </div>
  );
}

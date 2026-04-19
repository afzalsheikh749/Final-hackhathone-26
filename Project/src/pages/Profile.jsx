import React, { useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'Ayesha Khan',
    location: 'Karachi',
    skills: 'Figma, UI/UX, HTML/CSS, Career Guidance',
    interests: 'Hackathons, UI/UX, Community Building',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    console.log('Profile updated:', profile);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const updateProfile = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        {/* Profile Info */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Profile</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-950">{profile.name}</h1>
          <p className="mt-2 text-sm text-slate-500">Both • {profile.location}</p>

          <div className="mt-8 space-y-6">
            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">Skills and reputation</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">Trust score</p>
                  <p className="text-lg font-semibold text-slate-950">100%</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">Contributions</p>
                  <p className="text-lg font-semibold text-slate-950">35</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-600">Requests helped</p>
                  <p className="text-lg font-semibold text-slate-950">12</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.skills.split(',').map((skill, index) => (
                  <span key={index} className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">Recent activity</p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-emerald-700">H</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">Helped Sara with portfolio review</p>
                    <p className="text-xs text-slate-500">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-xs font-semibold text-blue-700">R</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">Created request for React help</p>
                    <p className="text-xs text-slate-500">1 day ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Edit Profile */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-700">Edit profile</p>
          <h2 className="mt-4 text-2xl font-extrabold text-slate-950">Update your identity</h2>

          <div className="mt-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => updateProfile('name', e.target.value)}
                className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Location</label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => updateProfile('location', e.target.value)}
                className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Skills</label>
              <input
                type="text"
                value={profile.skills}
                onChange={(e) => updateProfile('skills', e.target.value)}
                className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Separate skills with commas"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Interests</label>
              <input
                type="text"
                value={profile.interests}
                onChange={(e) => updateProfile('interests', e.target.value)}
                className="w-full rounded-3xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="What interests you?"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Save profile
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
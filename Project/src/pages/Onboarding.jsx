import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    name: '',
    location: '',
    skills: '',
    interests: '',
    role: 'need-help' // 'need-help', 'can-help', 'both'
  });
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      console.log('Onboarding complete:', profile);
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const updateProfile = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= num ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {num}
                </div>
                {num < 3 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step > num ? 'bg-emerald-700' : 'bg-slate-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-gray-100 shadow-sm">
          {step === 1 && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-950 mb-4">Welcome to HelpHub AI!</h1>
                <p className="text-slate-600">Let's set up your profile to connect you with the right people.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">What's your role?</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'need-help', label: 'Need Help', desc: 'Looking for assistance' },
                      { value: 'can-help', label: 'Can Help', desc: 'Ready to assist others' },
                      { value: 'both', label: 'Both', desc: 'Help and get help' }
                    ].map((role) => (
                      <button
                        key={role.value}
                        onClick={() => updateProfile('role', role.value)}
                        className={`p-4 rounded-2xl border-2 text-left transition ${
                          profile.role === role.value
                            ? 'border-emerald-700 bg-emerald-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <p className="font-semibold text-slate-900">{role.label}</p>
                        <p className="text-xs text-slate-600 mt-1">{role.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-950 mb-4">Tell us about yourself</h1>
                <p className="text-slate-600">This helps us match you with relevant opportunities.</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateProfile('name', e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => updateProfile('location', e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    placeholder="City, Country"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Skills</label>
                  <input
                    type="text"
                    value={profile.skills}
                    onChange={(e) => updateProfile('skills', e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    placeholder="React, Figma, Python, etc."
                  />
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-950 mb-4">Almost there!</h1>
                <p className="text-slate-600">What interests you most in our community?</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Interests</label>
                  <textarea
                    value={profile.interests}
                    onChange={(e) => updateProfile('interests', e.target.value)}
                    rows="4"
                    className="w-full rounded-2xl border border-gray-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 resize-none"
                    placeholder="Hackathons, UI/UX design, career advice, open source, etc."
                  />
                </div>

                <div className="bg-emerald-50 rounded-2xl p-4">
                  <p className="text-sm font-semibold text-emerald-900 mb-2">Profile Summary</p>
                  <div className="text-sm text-emerald-700 space-y-1">
                    <p><strong>Name:</strong> {profile.name || 'Not provided'}</p>
                    <p><strong>Location:</strong> {profile.location || 'Not provided'}</p>
                    <p><strong>Role:</strong> {profile.role === 'need-help' ? 'Need Help' : profile.role === 'can-help' ? 'Can Help' : 'Both'}</p>
                    <p><strong>Skills:</strong> {profile.skills || 'Not provided'}</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-3 text-sm font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition"
            >
              {step === 3 ? 'Complete Setup' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
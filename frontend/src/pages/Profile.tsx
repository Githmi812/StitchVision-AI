
import { useState } from 'react'
import type { FormEvent } from 'react'
import Navbar from '../components/Navbar'
import '../App.css'

type ProfileData = {
  fullName: string
  email: string
  height: string
  bust: string
  waist: string
  hip: string
  shoulder: string
  skinTone: string
}

const defaultProfile: ProfileData = {
  fullName: '',
  email: '',
  height: '',
  bust: '',
  waist: '',
  hip: '',
  shoulder: '',
  skinTone: 'medium',
}

function Profile() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    const saved = localStorage.getItem('stitchvision-profile')
    return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile
  })

  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (field: keyof ProfileData, value: string) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }))
    setSavedMessage('')
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    localStorage.setItem(
      'stitchvision-profile',
      JSON.stringify(profile)
    )

    setSavedMessage('Your profile has been saved successfully!')
  }

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-header">
          <p className="section-label">YOUR PERSONAL PROFILE</p>
          <h1>Create Your Perfect Fit Profile</h1>
          <p>
            Add your details and body measurements to create
            your personalized 3D fashion avatar.
          </p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <section className="profile-section">
            <h2>Personal Information</h2>

            <div className="profile-grid">
              <label>
                Full Name
                <input
                  type="text"
                  required
                  value={profile.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  required
                  value={profile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="Enter your email"
                />
              </label>
            </div>
          </section>

          <section className="profile-section">
            <h2>Body Measurements</h2>
            <p className="profile-hint">
              Enter your measurements in centimetres (cm).
            </p>

            <div className="profile-grid">
              {([
                ['height', 'Height (cm)', '160'],
                ['bust', 'Bust (cm)', '86'],
                ['waist', 'Waist (cm)', '70'],
                ['hip', 'Hip (cm)', '94'],
                ['shoulder', 'Shoulder Width (cm)', '38'],
              ] as const).map(([field, label, example]) => (
                <label key={field}>
                  {label}
                  <input
                    type="number"
                    required
                    min="1"
                    max="300"
                    step="0.1"
                    value={profile[field]}
                    onChange={(e) => handleChange(field, e.target.value)}
                    placeholder={`e.g. ${example}`}
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="profile-section">
            <h2>Choose Your Skin Tone</h2>
            <p className="profile-hint">
              Select the closest match for your 3D avatar.
            </p>

            <div className="skin-tone-options">
              {[
                { id: 'light', color: '#F5D6BE', name: 'Light' },
                { id: 'fair', color: '#E8B995', name: 'Fair' },
                { id: 'medium', color: '#C98D65', name: 'Medium' },
                { id: 'tan', color: '#A66B46', name: 'Tan' },
                { id: 'deep', color: '#70452F', name: 'Deep' },
              ].map((tone) => (
                <button
                  type="button"
                  key={tone.id}
                  className={`skin-tone ${profile.skinTone === tone.id ? 'selected' : ''}`}
                  onClick={() => handleChange('skinTone', tone.id)}
                >
                  <span
                    className="skin-tone-color"
                    style={{ backgroundColor: tone.color }}
                  />
                  {tone.name}
                </button>
              ))}
            </div>
          </section>

          <button type="submit" className="profile-save-btn">
            Save My Profile →
          </button>

          {savedMessage && (
            <p className="profile-success">{savedMessage}</p>
          )}
        </form>
      </main>
    </>
  )
}

export default Profile

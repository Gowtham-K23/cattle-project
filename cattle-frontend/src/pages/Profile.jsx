import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getProfile, updateProfile,
  uploadAvatar, deleteAccount
} from '../api/profile';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import {
  User, Mail, Phone, MapPin, Edit3,
  Save, X, Trash2, Camera, Shield,
  Calendar, Building, CheckCircle
} from 'lucide-react';

export default function Profile() {
  const navigate         = useNavigate();
  const { user, logout } = useAuth();
  const fileInputRef     = useRef(null);

  const [profile,  setProfile]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [editing,  setEditing]  = useState(false);
  const [saving,   setSaving]   = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [avatarUploading,   setAvatarUploading]   = useState(false);

  const [form, setForm] = useState({
    name: '', phoneNumber: '', address: '',
    city: '', state: '', country: '', age: ''
  });

  useEffect(() => { fetchProfile(); }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setProfile(res.data);
      setForm({
        name:        res.data.name        || '',
        phoneNumber: res.data.phoneNumber || '',
        address:     res.data.address     || '',
        city:        res.data.city        || '',
        state:       res.data.state       || '',
        country:     res.data.country     || '',
        age:         res.data.age         || '',
      });
    } catch {
      toast.error('Failed to load profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await updateProfile({
        ...form, age: form.age ? Number(form.age) : null
      });
      setProfile(res.data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarUploading(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const res = await uploadAvatar(formData);
      setProfile(res.data);
      toast.success('Profile photo updated!');
    } catch {
      toast.error('Failed to upload photo.');
    } finally {
      setAvatarUploading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await deleteAccount();
      toast.success('Account deleted permanently.');
      logout();
      navigate('/signup');
    } catch {
      toast.error('Failed to delete account.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return (
    <div className="page-bg">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-32">
        <div className="w-12 h-12 border-4 border-primary-600
                        border-t-transparent rounded-full animate-spin
                        mb-4" />
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Loading profile...
        </p>
      </div>
    </div>
  );

  const infoFields = [
    { key: 'phoneNumber', label: 'Phone Number', icon: Phone,    placeholder: '+91 99999 99999', type: 'text'   },
    { key: 'age',         label: 'Age',          icon: User,     placeholder: '25',              type: 'number' },
    { key: 'address',     label: 'Address',      icon: MapPin,   placeholder: 'Street / Village',type: 'text',  span: true },
    { key: 'city',        label: 'City',         icon: Building, placeholder: 'Madurai',         type: 'text'   },
    { key: 'state',       label: 'State',        icon: MapPin,   placeholder: 'Tamil Nadu',      type: 'text'   },
    { key: 'country',     label: 'Country',      icon: MapPin,   placeholder: 'India',           type: 'text'   },
  ];

  return (
    <div className="page-bg">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6
                        animate-slide-up">
          <div>
            <h1 className="text-3xl font-black text-gray-900
                           dark:text-white">
              My Profile
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Manage your personal information
            </p>
          </div>
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="btn-primary flex items-center gap-2 px-5 py-2.5">
              <Edit3 className="w-4 h-4" /> Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => { setEditing(false); fetchProfile(); }}
                className="flex items-center gap-1 border border-gray-200
                           dark:border-gray-700 text-gray-600
                           dark:text-gray-400 text-sm font-semibold
                           px-4 py-2.5 rounded-xl hover:bg-gray-50
                           dark:hover:bg-gray-800 transition">
                <X className="w-4 h-4" /> Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="btn-primary flex items-center gap-1 px-4
                           py-2.5 text-sm">
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          )}
        </div>

        {/* Avatar + identity card */}
        <div className="card p-6 mb-4 animate-slide-up">
          <div className="flex items-center gap-6">

            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-3xl overflow-hidden
                              bg-gradient-to-br from-primary-400
                              to-emerald-500 flex items-center
                              justify-center border-4 border-white
                              dark:border-gray-700 shadow-lg">
                {profile?.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl font-black text-white">
                    {profile?.name?.[0]?.toUpperCase()}
                  </span>
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={avatarUploading}
                className="absolute -bottom-1 -right-1 bg-primary-600
                           hover:bg-primary-700 text-white p-2 rounded-xl
                           shadow-lg transition disabled:opacity-60">
                {avatarUploading
                  ? <div className="w-3 h-3 animate-spin rounded-full
                                    border-2 border-white
                                    border-t-transparent" />
                  : <Camera className="w-3 h-3" />
                }
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            {/* Identity */}
            <div className="flex-1 min-w-0">
              {editing ? (
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })}
                  className="input-field text-lg font-bold mb-2"
                  placeholder="Full name"
                />
              ) : (
                <h2 className="text-xl font-black text-gray-900
                               dark:text-white mb-2 truncate">
                  {profile?.name}
                </h2>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs px-3 py-1.5 rounded-full
                  font-bold ${profile?.role === 'SELLER'
                    ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400'
                    : 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400'}`}>
                  {profile?.role}
                </span>
                <span className="flex items-center gap-1 text-xs
                                 text-gray-500 dark:text-gray-400
                                 bg-gray-100 dark:bg-gray-800
                                 px-3 py-1.5 rounded-full">
                  <CheckCircle className="w-3 h-3 text-green-500" />
                  Verified
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-sm
                              text-gray-500 dark:text-gray-400 mt-2">
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">{profile?.email}</span>
                <span className="text-xs text-gray-400
                                 dark:text-gray-600">(locked)</span>
              </div>

              {profile?.createdAt && (
                <div className="flex items-center gap-1.5 text-xs
                                text-gray-400 dark:text-gray-500 mt-1">
                  <Calendar className="w-3 h-3" />
                  Member since{' '}
                  {new Date(profile.createdAt).toLocaleDateString(
                    'en-IN', { year: 'numeric', month: 'long' }
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info fields */}
        <div className="card p-6 mb-4 animate-slide-up">
          <h3 className="font-bold text-gray-800 dark:text-white mb-5
                          flex items-center gap-2">
            <div className="bg-primary-100 dark:bg-primary-900/50 p-1.5
                            rounded-lg">
              <User className="w-4 h-4 text-primary-600
                               dark:text-primary-400" />
            </div>
            Personal Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {infoFields.map(({ key, label, icon: Icon,
                               placeholder, type, span }) => (
              <div key={key}
                   className={span ? 'md:col-span-2' : ''}>
                <label className="block text-xs font-semibold
                                  text-gray-500 dark:text-gray-400
                                  mb-1.5">
                  {label}
                </label>
                {editing ? (
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center gap-2 text-sm
                                  text-gray-700 dark:text-gray-300
                                  bg-gray-50 dark:bg-gray-800/50
                                  rounded-xl px-3 py-2.5">
                    <Icon className="w-4 h-4 text-gray-400
                                     dark:text-gray-500 flex-shrink-0" />
                    <span>
                      {profile?.[key] || (
                        <span className="text-gray-400 dark:text-gray-600
                                         italic text-xs">
                          Not provided
                        </span>
                      )}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="card p-5 mb-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-900/40 p-2
                              rounded-xl">
                <Shield className="w-5 h-5 text-blue-600
                                   dark:text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-white
                               text-sm">
                  Password & Security
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Change your account password
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/forgot-password')}
              className="text-sm text-primary-600 dark:text-primary-400
                         font-semibold hover:underline transition px-4
                         py-2 rounded-xl hover:bg-primary-50
                         dark:hover:bg-primary-900/30">
              Change →
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="bg-red-50 dark:bg-red-950/30 border
                        border-red-200 dark:border-red-900 rounded-2xl
                        p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-2">
            <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h3 className="font-bold text-red-700 dark:text-red-400">
              Danger Zone
            </h3>
          </div>
          <p className="text-sm text-red-600 dark:text-red-500 mb-4">
            Permanently delete your account and all data.
            You can sign up again with the same email after deletion.
          </p>

          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="bg-red-600 hover:bg-red-700 text-white text-sm
                         font-bold px-5 py-2.5 rounded-xl transition
                         hover:shadow-lg active:scale-95">
              Delete My Account
            </button>
          ) : (
            <div className="bg-white dark:bg-gray-900 border
                            border-red-300 dark:border-red-800
                            rounded-xl p-4 animate-scale-in">
              <p className="text-sm font-bold text-red-700
                            dark:text-red-400 mb-3">
                ⚠️ This cannot be undone. Are you absolutely sure?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 border border-gray-200
                             dark:border-gray-700 text-gray-600
                             dark:text-gray-400 py-2.5 rounded-xl
                             text-sm font-semibold hover:bg-gray-50
                             dark:hover:bg-gray-800 transition">
                  Cancel
                </button>
                <button
                  onClick={handleDeleteAccount}
                  disabled={deleting}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white
                             py-2.5 rounded-xl text-sm font-bold
                             transition disabled:opacity-60 active:scale-95">
                  {deleting ? 'Deleting...' : 'Yes, Delete Forever'}
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
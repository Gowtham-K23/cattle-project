import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getListingById, contactSeller } from '../../api/buyer';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import {
  ArrowLeft, MapPin, Phone, Mail, CheckCircle,
  IndianRupee, Send, Shield, Star
} from 'lucide-react';

export default function ListingDetail() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { user }  = useAuth();

  const [listing,   setListing]   = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [sending,   setSending]   = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [contacted, setContacted] = useState(false);
  const [form, setForm] = useState({
    buyerName:    user?.name || '',
    buyerPhone:   '',
    buyerAddress: '',
    buyerState:   '',
  });

  useEffect(() => { fetchListing(); }, [id]);

  const fetchListing = async () => {
    try {
      const res = await getListingById(id);
      setListing(res.data);
    } catch {
      toast.error('Listing not found.');
      navigate('/buyer/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleContact = async (e) => {
    e.preventDefault();
    if (!form.buyerPhone) {
      toast.error('Please enter your phone number.');
      return;
    }
    setSending(true);
    try {
      await contactSeller({ ...form, listingId: Number(id) });
      toast.success('Request sent! Seller will contact you soon.');
      setContacted(true);
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send.');
    } finally {
      setSending(false);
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
          Loading listing...
        </p>
      </div>
    </div>
  );

  if (!listing) return null;

  return (
    <div className="page-bg">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Back */}
        <button
          onClick={() => navigate('/buyer/dashboard')}
          className="flex items-center gap-2 text-sm text-gray-500
                     dark:text-gray-400 hover:text-primary-600
                     dark:hover:text-primary-400 mb-6 transition-all
                     duration-200 group animate-slide-up">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1
                                transition-transform duration-200" />
          Back to listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6
                        animate-slide-up">

          {/* Left — Image + accuracy */}
          <div className="space-y-4">

            {/* Image */}
            <div className="card overflow-hidden">
              <div className="relative">
                <img
                  src={listing.imageUrl}
                  alt={listing.breedType}
                  className="w-full h-80 object-cover"
                  onError={(e) => {
                    e.target.src =
                      'https://placehold.co/600x400?text=No+Image';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t
                                from-black/30 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/95
                                 dark:bg-gray-900/95 text-primary-700
                                 dark:text-primary-400 text-sm font-bold
                                 px-3 py-1.5 rounded-full shadow-lg">
                  {listing.animalType}
                </span>
                <span className="absolute top-4 right-4 bg-green-500
                                 text-white text-xs font-bold px-3 py-1.5
                                 rounded-full shadow-lg flex items-center
                                 gap-1">
                  <CheckCircle className="w-3 h-3" /> Verified Healthy
                </span>
              </div>
            </div>

            {/* Health accuracy card */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-gray-700 dark:text-gray-300
                               flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary-600
                                     dark:text-primary-400" />
                  Health Accuracy
                </p>
                <span className="text-2xl font-black text-primary-600
                                 dark:text-primary-400">
                  {listing.accuracyScore}%
                </span>
              </div>
              <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full
                              overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r
                             from-primary-500 to-emerald-400
                             transition-all duration-1000"
                  style={{ width: `${listing.accuracyScore}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400
                              dark:text-gray-500 mt-1.5">
                <span>0%</span>
                <span className="text-primary-600 dark:text-primary-400
                                 font-semibold">
                  85% threshold
                </span>
                <span>100%</span>
              </div>
            </div>

          </div>

          {/* Right — Details + contact */}
          <div className="space-y-4">

            {/* Breed info */}
            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-black text-gray-900
                                 dark:text-white mb-1">
                    {listing.breedType}
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {listing.animalType} Breed
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-amber-50
                                dark:bg-amber-900/30 px-3 py-1.5
                                rounded-xl">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-bold text-amber-600
                                   dark:text-amber-400">
                    Premium
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                <IndianRupee className="w-6 h-6 text-primary-600
                                        dark:text-primary-400" />
                <span className="text-3xl font-black text-primary-600
                                 dark:text-primary-400">
                  {listing.price?.toLocaleString('en-IN')}
                </span>
              </div>

              {listing.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400
                               bg-gray-50 dark:bg-gray-800/50 rounded-xl
                               p-3 leading-relaxed">
                  {listing.description}
                </p>
              )}
            </div>

            {/* Seller info */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-800 dark:text-white mb-4
                              flex items-center gap-2">
                <div className="w-6 h-6 bg-primary-100 dark:bg-primary-900/50
                                rounded-full flex items-center
                                justify-center">
                  <span className="text-xs font-black text-primary-600
                                   dark:text-primary-400">
                    S
                  </span>
                </div>
                Seller Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100
                                  dark:bg-primary-900/50 rounded-full
                                  flex items-center justify-center
                                  flex-shrink-0">
                    <span className="font-black text-primary-600
                                     dark:text-primary-400">
                      {listing.sellerName?.[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 dark:text-white
                                  text-sm">
                      {listing.sellerName}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Verified Seller
                    </p>
                  </div>
                </div>

                {listing.sellerPhone && (
                  <div className="flex items-center gap-2 text-sm
                                  text-gray-600 dark:text-gray-400
                                  bg-gray-50 dark:bg-gray-800/50
                                  rounded-xl px-3 py-2">
                    <Phone className="w-4 h-4 text-primary-500
                                      flex-shrink-0" />
                    {listing.sellerPhone}
                  </div>
                )}
                {listing.sellerEmail && (
                  <div className="flex items-center gap-2 text-sm
                                  text-gray-600 dark:text-gray-400
                                  bg-gray-50 dark:bg-gray-800/50
                                  rounded-xl px-3 py-2">
                    <Mail className="w-4 h-4 text-primary-500
                                     flex-shrink-0" />
                    {listing.sellerEmail}
                  </div>
                )}
                {listing.sellerState && (
                  <div className="flex items-center gap-2 text-sm
                                  text-gray-600 dark:text-gray-400
                                  bg-gray-50 dark:bg-gray-800/50
                                  rounded-xl px-3 py-2">
                    <MapPin className="w-4 h-4 text-primary-500
                                       flex-shrink-0" />
                    {[listing.sellerAddress, listing.sellerState,
                      listing.sellerCountry]
                      .filter(Boolean).join(', ')}
                  </div>
                )}
              </div>
            </div>

            {/* Contact section */}
            {contacted ? (
              <div className="card p-6 text-center border-green-200
                              dark:border-green-800 bg-green-50
                              dark:bg-green-900/20 animate-scale-in">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50
                                rounded-full flex items-center justify-center
                                mx-auto mb-3">
                  <CheckCircle className="w-8 h-8 text-green-600
                                          dark:text-green-400" />
                </div>
                <h3 className="font-bold text-green-700 dark:text-green-400
                                text-lg mb-1">
                  Request Sent!
                </h3>
                <p className="text-sm text-green-600 dark:text-green-500">
                  The seller has been notified via email and app
                  notification. They will contact you soon.
                </p>
              </div>

            ) : !showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="w-full btn-primary py-4 flex items-center
                           justify-center gap-2 text-base">
                <Send className="w-5 h-5" />
                Connect with Seller
              </button>

            ) : (
              <form
                onSubmit={handleContact}
                className="card p-5 animate-scale-in">
                <h3 className="font-bold text-gray-800 dark:text-white
                                mb-4">
                  Your Contact Details
                </h3>
                <div className="space-y-3">
                  {[
                    { key: 'buyerName',    label: 'Your Name *',     placeholder: 'Full name' },
                    { key: 'buyerPhone',   label: 'Phone Number *',  placeholder: '+91 99999 99999' },
                    { key: 'buyerAddress', label: 'Address',         placeholder: 'Street / Village' },
                    { key: 'buyerState',   label: 'State',           placeholder: 'e.g. Tamil Nadu' },
                  ].map(({ key, label, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold
                                        text-gray-600 dark:text-gray-400
                                        mb-1">
                        {label}
                      </label>
                      <input
                        value={form[key]}
                        placeholder={placeholder}
                        onChange={(e) =>
                          setForm({ ...form, [key]: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 border border-gray-200
                               dark:border-gray-700 text-gray-600
                               dark:text-gray-400 py-2.5 rounded-xl
                               text-sm font-semibold hover:bg-gray-50
                               dark:hover:bg-gray-800 transition">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex-1 btn-primary py-2.5 text-sm
                               flex items-center justify-center gap-1">
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white
                                        border-t-transparent rounded-full
                                        animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Request
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
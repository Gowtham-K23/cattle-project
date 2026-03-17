import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyListings } from '../../api/seller';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import {
  PlusCircle, ImageOff, IndianRupee,
  Tag, TrendingUp, Package, CheckCircle,
  Clock, ArrowRight
} from 'lucide-react';

export default function SellerDashboard() {
  const { user }    = useAuth();
  const navigate    = useNavigate();
  const [listings,  setListings] = useState([]);
  const [loading,   setLoading]  = useState(true);

  useEffect(() => { fetchListings(); }, []);

  const fetchListings = async () => {
    try {
      const res = await getMyListings();
      setListings(res.data);
    } catch {
      toast.error('Failed to load listings.');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      label: 'Total Listings',
      value: listings.length,
      icon: Package,
      color: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      border: 'border-blue-100 dark:border-blue-800',
    },
    {
      label: 'Active',
      value: listings.filter(l => l.status === 'ACTIVE').length,
      icon: TrendingUp,
      color: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      border: 'border-green-100 dark:border-green-800',
    },
    {
      label: 'Healthy Breeds',
      value: listings.filter(l => l.isHealthy).length,
      icon: CheckCircle,
      color: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-100 dark:border-emerald-800',
    },
    {
      label: 'Pending',
      value: listings.filter(l => l.status === 'PENDING').length,
      icon: Clock,
      color: 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
      border: 'border-amber-100 dark:border-amber-800',
    },
  ];

  return (
    <div className="page-bg">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8
                        animate-slide-up">
          <div>
            <h1 className="text-3xl font-black text-gray-900
                           dark:text-white">
              My Listings
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Welcome back,{' '}
              <span className="text-primary-600 dark:text-primary-400
                               font-semibold">
                {user?.name}
              </span>
              ! Manage your cattle & buffalo listings.
            </p>
          </div>
          <button
            onClick={() => navigate('/seller/upload')}
            className="btn-primary flex items-center gap-2 px-5 py-3">
            <PlusCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Upload New</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8
                        animate-slide-up">
          {stats.map((stat) => (
            <div key={stat.label}
              className={`card border ${stat.border} p-5
                          hover:shadow-md transition-all duration-200`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-3xl font-black text-gray-800
                                 dark:text-white">
                  {stat.value}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400
                            font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Listings */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-primary-600
                            border-t-transparent rounded-full
                            animate-spin mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Loading your listings...
            </p>
          </div>
        ) : listings.length === 0 ? (
          <div className="card p-16 text-center animate-fade-in">
            <div className="bg-gray-100 dark:bg-gray-800 w-20 h-20
                            rounded-3xl flex items-center justify-center
                            mx-auto mb-5">
              <ImageOff className="w-10 h-10 text-gray-400
                                   dark:text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-700
                           dark:text-gray-300 mb-2">
              No listings yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6
                          max-w-xs mx-auto">
              Upload your first cattle or buffalo image to get started
              on the marketplace
            </p>
            <button
              onClick={() => navigate('/seller/upload')}
              className="btn-primary px-8 py-3 inline-flex items-center
                         gap-2">
              <PlusCircle className="w-5 h-5" />
              Upload First Listing
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white
                           mb-4">
              All Listings
              <span className="ml-2 text-sm font-medium text-gray-400
                               dark:text-gray-500">
                ({listings.length})
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2
                            lg:grid-cols-3 gap-5">
              {listings.map((listing, idx) => (
                <div
                  key={listing.id}
                  className="card overflow-hidden card-hover group"
                  style={{ animationDelay: `${idx * 0.05}s` }}>

                  {/* Image */}
                  <div className="h-44 bg-gray-100 dark:bg-gray-700
                                  overflow-hidden relative">
                    <img
                      src={listing.imageUrl}
                      alt={listing.breedType}
                      className="w-full h-full object-cover
                                 group-hover:scale-110 transition-transform
                                 duration-500"
                      onError={(e) => {
                        e.target.src =
                          'https://placehold.co/400x200?text=No+Image';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t
                                    from-black/40 to-transparent opacity-0
                                    group-hover:opacity-100
                                    transition-opacity duration-300" />
                    <span className={`absolute top-2 right-2 text-xs
                      px-2.5 py-1 rounded-full font-bold shadow-sm
                      ${listing.isHealthy
                        ? 'bg-green-500 text-white'
                        : 'bg-red-500 text-white'}`}>
                      {listing.isHealthy ? '✓ Healthy' : '⚠ Care'}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-800
                                       dark:text-white text-base">
                          {listing.breedType}
                        </h3>
                        <span className="text-xs text-gray-500
                                         dark:text-gray-400">
                          {listing.animalType}
                        </span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full
                        font-medium ${listing.status === 'ACTIVE'
                          ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>
                        {listing.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs
                                    text-gray-500 dark:text-gray-400 mb-3">
                      <Tag className="w-3 h-3" />
                      <span>
                        Accuracy:{' '}
                        <span className="font-semibold text-primary-600
                                         dark:text-primary-400">
                          {listing.accuracyScore}%
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between
                                    pt-3 border-t border-gray-100
                                    dark:border-gray-700">
                      <div className="flex items-center gap-0.5
                                      text-primary-600 dark:text-primary-400
                                      font-black text-lg">
                        <IndianRupee className="w-4 h-4" />
                        {listing.price?.toLocaleString('en-IN')}
                      </div>
                      <span className="text-xs text-gray-400
                                       dark:text-gray-500">
                        {new Date(listing.createdAt)
                          .toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
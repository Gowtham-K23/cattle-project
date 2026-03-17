import { useState, useEffect } from 'react';
import { getAllListings } from '../../api/buyer';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import ListingCard from '../../components/ListingCard';
import toast from 'react-hot-toast';
import { Search, SlidersHorizontal, PackageOpen } from 'lucide-react';

export default function BuyerDashboard() {
  const { user }   = useAuth();
  const [listings, setListings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [filter,   setFilter]   = useState('ALL');

  useEffect(() => { fetchListings(); }, []);

  useEffect(() => {
    let result = listings;
    if (filter !== 'ALL')
      result = result.filter(l => l.animalType === filter);
    if (search)
      result = result.filter(l =>
        l.breedType.toLowerCase().includes(search.toLowerCase()) ||
        l.sellerState?.toLowerCase().includes(search.toLowerCase())
      );
    setFiltered(result);
  }, [search, filter, listings]);

  const fetchListings = async () => {
    try {
      const res = await getAllListings();
      setListings(res.data);
      setFiltered(res.data);
    } catch {
      toast.error('Failed to load listings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">
            Browse Listings
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Welcome,{' '}
            <span className="text-primary-600 dark:text-primary-400
                             font-semibold">
              {user?.name}
            </span>
            ! Find healthy cattle and buffaloes near you.
          </p>
        </div>

        {/* Search + Filter bar */}
        <div className="card p-4 mb-6 animate-slide-up">
          <div className="flex flex-col sm:flex-row gap-3">

            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2
                                 w-4 h-4 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by breed, state..."
                className="input-field pl-10"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-400
                                            flex-shrink-0" />
              <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800
                              rounded-xl">
                {[
                  { key: 'ALL',     label: 'All' },
                  { key: 'CATTLE',  label: '🐄 Cattle' },
                  { key: 'BUFFALO', label: '🐃 Buffalo' },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold
                      transition-all duration-200
                      ${filter === f.key
                        ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4
                        animate-fade-in">
            Showing{' '}
            <span className="font-bold text-gray-800 dark:text-gray-200">
              {filtered.length}
            </span>{' '}
            listing{filtered.length !== 1 ? 's' : ''}
            {filter !== 'ALL' && ` for ${filter}`}
            {search && ` matching "${search}"`}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-primary-600
                            border-t-transparent rounded-full
                            animate-spin mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Loading listings...
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="card p-16 text-center animate-fade-in">
            <div className="bg-gray-100 dark:bg-gray-800 w-20 h-20
                            rounded-3xl flex items-center justify-center
                            mx-auto mb-5">
              <PackageOpen className="w-10 h-10 text-gray-400
                                      dark:text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-700
                           dark:text-gray-300 mb-2">
              No listings found
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Try changing your search or filter
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2
                          lg:grid-cols-3 gap-5 animate-fade-in">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
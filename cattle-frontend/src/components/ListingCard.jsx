import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Tag, IndianRupee, ArrowRight } from 'lucide-react';

export default function ListingCard({ listing }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/buyer/listings/${listing.id}`)}
      className="card card-hover cursor-pointer overflow-hidden group">

      {/* Image */}
      <div className="h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden
                      relative">
        <img
          src={listing.imageUrl}
          alt={listing.breedType}
          className="w-full h-full object-cover transition-transform
                     duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x200?text=No+Image';
          }}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50
                        to-transparent opacity-0 group-hover:opacity-100
                        transition-opacity duration-300" />

        {/* Animal type badge */}
        <span className="absolute top-3 right-3 text-xs bg-white/90
                         dark:bg-gray-900/90 text-primary-700
                         dark:text-primary-400 px-2.5 py-1 rounded-full
                         font-bold shadow-sm">
          {listing.animalType}
        </span>

        {/* View details on hover */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center
                        opacity-0 group-hover:opacity-100 transition-all
                        duration-300 translate-y-2
                        group-hover:translate-y-0">
          <span className="bg-white dark:bg-gray-900 text-primary-600
                           dark:text-primary-400 text-xs font-bold px-4
                           py-1.5 rounded-full flex items-center gap-1
                           shadow-md">
            View Details <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-800 dark:text-white text-lg
                         leading-tight">
            {listing.breedType}
          </h3>
          <span className="text-xs bg-green-100 dark:bg-green-900/40
                           text-green-700 dark:text-green-400 px-2 py-1
                           rounded-full font-semibold flex-shrink-0 ml-2">
            ✓ Healthy
          </span>
        </div>

        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-xs
                          text-gray-500 dark:text-gray-400">
            <Tag className="w-3 h-3" />
            <span>Accuracy: <span className="font-semibold
                                             text-primary-600
                                             dark:text-primary-400">
              {listing.accuracyScore}%
            </span></span>
          </div>

          {listing.sellerState && (
            <div className="flex items-center gap-1.5 text-xs
                            text-gray-500 dark:text-gray-400">
              <MapPin className="w-3 h-3" />
              <span>{listing.sellerState}, {listing.sellerCountry}</span>
            </div>
          )}

          {listing.sellerPhone && (
            <div className="flex items-center gap-1.5 text-xs
                            text-gray-500 dark:text-gray-400">
              <Phone className="w-3 h-3" />
              <span>{listing.sellerPhone}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t
                        border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-0.5 text-primary-600
                          dark:text-primary-400 font-black text-xl">
            <IndianRupee className="w-4 h-4" />
            <span>{listing.price?.toLocaleString('en-IN')}</span>
          </div>
          <span className="text-xs font-semibold text-primary-600
                           dark:text-primary-400 bg-primary-50
                           dark:bg-primary-900/30 px-3 py-1.5 rounded-xl
                           group-hover:bg-primary-600
                           group-hover:text-white transition-all
                           duration-200">
            View →
          </span>
        </div>
      </div>
    </div>
  );
}
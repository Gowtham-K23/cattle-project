import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadImage, publishListing } from '../../api/seller';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import {
  UploadCloud, CheckCircle, AlertTriangle,
  ArrowLeft, IndianRupee
} from 'lucide-react';

export default function UploadImage() {
  const navigate = useNavigate();
  const [step,        setStep]        = useState(1);
  const [animalType,  setAnimalType]  = useState('CATTLE');
  const [imageFile,   setImageFile]   = useState(null);
  const [preview,     setPreview]     = useState(null);
  const [mlResult,    setMlResult]    = useState(null);
  const [loading,     setLoading]     = useState(false);
  const [publishForm, setPublishForm] = useState({
    description: '', price: ''
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!imageFile) { toast.error('Please select an image.'); return; }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('animalType', animalType);
      const res = await uploadImage(formData);
      setMlResult(res.data);
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!publishForm.price) { toast.error('Please enter a price.'); return; }
    setLoading(true);
    try {
      await publishListing({
        breedType:     mlResult.breedType,
        animalType:    mlResult.animalType,
        accuracyScore: mlResult.accuracyScore,
        imageUrl:      mlResult.imageUrl,
        description:   publishForm.description,
        price:         Number(publishForm.price),
      });
      toast.success('Listing published successfully!');
      navigate('/seller/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Publish failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">

        {/* Back button */}
        <button onClick={() => navigate('/seller/dashboard')}
          className="flex items-center gap-1 text-sm text-gray-500
                     hover:text-gray-700 mb-6 transition">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {['Upload Image', 'ML Result', 'Publish'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center
                justify-center text-xs font-bold transition-all
                ${step > i + 1 || step === i + 1
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-500'}`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span className={`text-sm font-medium
                ${step === i + 1 ? 'text-primary-600' : 'text-gray-400'}`}>
                {s}
              </span>
              {i < 2 && (
                <div className={`h-0.5 w-8
                  ${step > i + 1 ? 'bg-primary-600' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* ── Step 1 — Upload ── */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm border
                          border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              Upload Animal Image
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Select the animal type and upload a clear photo
            </p>

            {/* Animal type toggle */}
            <div className="flex gap-3 mb-6">
              {['CATTLE', 'BUFFALO'].map((type) => (
                <button key={type}
                  onClick={() => setAnimalType(type)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold
                    border-2 transition
                    ${animalType === type
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                  {type === 'CATTLE' ? '🐄 Cattle' : '🐃 Buffalo'}
                </button>
              ))}
            </div>

            {/* Dropzone */}
            <label className={`block border-2 border-dashed rounded-xl p-8
              text-center cursor-pointer transition
              ${preview
                ? 'border-primary-400 bg-primary-50'
                : 'border-gray-300 hover:border-primary-400 bg-gray-50'}`}>
              {preview ? (
                <img src={preview} alt="preview"
                  className="max-h-56 mx-auto rounded-lg object-cover" />
              ) : (
                <>
                  <UploadCloud className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Click to select image</p>
                  <p className="text-xs text-gray-400 mt-1">
                    JPG, PNG, WEBP up to 10MB
                  </p>
                </>
              )}
              <input type="file" accept="image/*" className="hidden"
                onChange={handleFileChange} />
            </label>

            {preview && (
              <p className="text-xs text-center text-gray-400 mt-2">
                Click image to change
              </p>
            )}

            <button onClick={handleUpload} disabled={loading || !imageFile}
              className="w-full mt-6 bg-primary-600 hover:bg-primary-700
                         text-white font-semibold py-3 rounded-xl transition
                         disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4
                                  border-2 border-white border-t-transparent" />
                  Analyzing...
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" /> Analyze Image
                </>
              )}
            </button>
          </div>
        )}

        {/* ── Step 2 — ML Result ── */}
        {step === 2 && mlResult && (
          <div className="bg-white rounded-2xl shadow-sm border
                          border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Analysis Result
            </h2>

            {/* Uploaded image */}
            <img
              src={`http://localhost:8080/${mlResult.imageUrl}`}
              alt="uploaded"
              className="w-full h-52 object-cover rounded-xl mb-6"
              onError={(e) => {
                e.target.src = 'https://placehold.co/400x200?text=Image';
              }}
            />

            {/* Result card — GREEN if healthy, RED if not */}
            <div className={`rounded-xl p-4 mb-4 border ${
              mlResult.healthy
                ? 'bg-green-50 border-green-200'
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center gap-2 mb-3">
                {mlResult.healthy
                  ? <CheckCircle className="text-green-600 w-5 h-5" />
                  : <AlertTriangle className="text-red-500 w-5 h-5" />
                }
                <span className={`font-bold text-lg ${
                  mlResult.healthy ? 'text-green-700' : 'text-red-600'
                }`}>
                  {mlResult.healthy ? 'Healthy Breed' : 'Needs Attention'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500">Breed</p>
                  <p className="font-semibold text-gray-800">
                    {mlResult.breedType}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Animal</p>
                  <p className="font-semibold text-gray-800">
                    {mlResult.animalType}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Accuracy</p>
                  <p className="font-semibold text-gray-800">
                    {mlResult.accuracyScore}%
                  </p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <p className={`font-semibold ${
                    mlResult.healthy ? 'text-green-600' : 'text-red-500'
                  }`}>
                    {mlResult.healthy
                      ? '≥ 85% — Can publish'
                      : '< 85% — Cannot publish'}
                  </p>
                </div>
              </div>
            </div>

            {/* Accuracy progress bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Health accuracy</span>
                <span>{mlResult.accuracyScore}%</span>
              </div>
              <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    mlResult.healthy ? 'bg-green-500' : 'bg-red-400'
                  }`}
                  style={{ width: `${mlResult.accuracyScore}%` }}
                />
              </div>
              {/* 85% threshold marker */}
              <div className="relative mt-1">
                <div className="absolute text-xs text-gray-400"
                     style={{ left: '85%' }}>
                  | 85%
                </div>
              </div>
            </div>

            {/* Precautions — only shown if NOT healthy (accuracy below 85%) */}
            {!mlResult.healthy && mlResult.precautions?.length > 0 && (
              <div className="bg-amber-50 border border-amber-200
                              rounded-xl p-4 mb-4">
                <p className="font-semibold text-amber-700 mb-2
                               flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  Precautions to follow:
                </p>
                <ul className="space-y-1">
                  {mlResult.precautions.map((p, i) => (
                    <li key={i}
                      className="text-sm text-amber-800 flex items-start gap-2">
                      <span className="text-amber-500 mt-0.5">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action — Proceed if healthy, Try Again if not */}
            {mlResult.healthy ? (
              <button onClick={() => setStep(3)}
                className="w-full bg-primary-600 hover:bg-primary-700
                           text-white font-semibold py-3 rounded-xl transition">
                Proceed to Publish →
              </button>
            ) : (
              <button onClick={() => setStep(1)}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white
                           font-semibold py-3 rounded-xl transition">
                Try Another Image
              </button>
            )}
          </div>
        )}

        {/* ── Step 3 — Publish ── */}
        {step === 3 && mlResult && (
          <div className="bg-white rounded-2xl shadow-sm border
                          border-gray-100 p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              Publish Listing
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Add price and description to go live
            </p>

            {/* Breed summary */}
            <div className="bg-gray-50 rounded-xl p-3 mb-4
                            flex items-center gap-3">
              <img
                src={`http://localhost:8080/${mlResult.imageUrl}`}
                alt="breed"
                className="w-16 h-16 rounded-lg object-cover"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/80x80?text=Img';
                }}
              />
              <div>
                <p className="font-bold text-gray-800">{mlResult.breedType}</p>
                <p className="text-sm text-gray-500">
                  {mlResult.animalType} • {mlResult.accuracyScore}% healthy
                </p>
                <span className="text-xs bg-green-100 text-green-700
                                 px-2 py-0.5 rounded-full font-medium">
                  ✓ Verified Healthy
                </span>
              </div>
            </div>

            {/* Price input */}
            <div className="mb-4">
              <label className="block text-sm font-medium
                                text-gray-700 mb-1">
                Price (₹) *
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2
                                        -translate-y-1/2 w-4 h-4
                                        text-gray-400" />
                <input type="number" min={0}
                  value={publishForm.price}
                  onChange={(e) => setPublishForm({
                    ...publishForm, price: e.target.value
                  })}
                  placeholder="e.g. 75000"
                  className="w-full border border-gray-200 rounded-xl
                             pl-9 pr-4 py-3 text-sm focus:outline-none
                             focus:ring-2 focus:ring-primary-500 transition" />
              </div>
            </div>

            {/* Description input */}
            <div className="mb-6">
              <label className="block text-sm font-medium
                                text-gray-700 mb-1">
                Description
              </label>
              <textarea rows={3}
                value={publishForm.description}
                onChange={(e) => setPublishForm({
                  ...publishForm, description: e.target.value
                })}
                placeholder="e.g. Good milk yield, vaccinated, friendly..."
                className="w-full border border-gray-200 rounded-xl
                           px-4 py-3 text-sm focus:outline-none
                           focus:ring-2 focus:ring-primary-500
                           transition resize-none" />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(2)}
                className="flex-1 border border-gray-200 text-gray-600
                           font-semibold py-3 rounded-xl
                           hover:bg-gray-50 transition">
                Back
              </button>
              <button onClick={handlePublish} disabled={loading}
                className="flex-grow bg-primary-600 hover:bg-primary-700
                           text-white font-semibold py-3 rounded-xl
                           transition disabled:opacity-60">
                {loading ? 'Publishing...' : 'Publish Listing 🎉'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
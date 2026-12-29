'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HeadphoneData, SOUND_PROFILE_MAP } from '@/types/data';
import { HeadphoneImage } from '@/components/HeadphoneImage';
import { useReviewScore } from '@/hooks/useReviewScores';

interface HeadphoneDetailsProps {
  headphone: HeadphoneData | null;
  onClose: () => void;
}

export function HeadphoneDetails({ headphone, onClose }: HeadphoneDetailsProps) {
  const { score: reviewScore, totalReviews, sources } = useReviewScore(headphone?.headphone_id ?? '');

  if (!headphone) return null;

  const soundProfile = SOUND_PROFILE_MAP[headphone.sound_profile] || { bass: 0.5, mids: 0.5, treble: 0.5 };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="h-full w-full max-w-2xl bg-sonic-dark border-l border-white/10 overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-sonic-dark/95 backdrop-blur-xl border-b border-white/10 p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-display font-bold text-white mb-2">
                  {headphone.brand} {headphone.model}
                </h2>
                <p className="text-white/60">
                  {headphone.type} • {headphone.noise_cancellation === 'Yes' ? 'ANC' : 'No ANC'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <svg className="w-6 h-6 text-white/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Image */}
            <div className="aspect-square bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl overflow-hidden flex items-center justify-center p-8">
              <HeadphoneImage
                headphoneId={headphone.headphone_id}
                brand={headphone.brand}
                model={headphone.model}
                type={headphone.type}
                bassLevel={headphone.bass_level}
                soundProfile={headphone.sound_profile}
                hasANC={headphone.noise_cancellation === 'Yes'}
                size="lg"
                className="w-full h-full max-w-xs"
              />
            </div>

            {/* Price & Rating */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm mb-1">Price</p>
                  <p className="text-4xl font-bold text-white">${headphone.price}</p>
                </div>
                {reviewScore !== null && (
                  <div className="text-right">
                    <p className="text-white/60 text-sm mb-1">Review Score</p>
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-bold text-sonic-pink">{reviewScore}</span>
                      <span className="text-white/40 text-sm">/100</span>
                    </div>
                    <p className="text-white/30 text-xs">{totalReviews.toLocaleString()} reviews</p>
                  </div>
                )}
              </div>
              {sources.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <p className="text-white/40 text-xs mb-2">Rating data as received from Best Buy</p>
                  {sources.map((s, i) => (
                    <a
                      key={i}
                      href={s.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm hover:bg-white/5 p-2 rounded -mx-2"
                    >
                      <span className="text-white/60">Best Buy</span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-white">{s.rating.toFixed(1)}</span>
                        <span className="text-white/40">({s.reviewCount.toLocaleString()})</span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Sound Profile */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Sound Signature</h3>
              <div className="space-y-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <SoundBarLarge label="Bass" level={(soundProfile.bass || 0.5) * 5} />
                <SoundBarLarge label="Mids" level={(soundProfile.mids || 0.5) * 5} />
                <SoundBarLarge label="Treble" level={(soundProfile.treble || 0.5) * 5} />
              </div>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                <SpecCard label="Type" value={headphone.type} />
                <SpecCard label="Use Case" value={headphone.use_case} />
                <SpecCard label="Sound Profile" value={headphone.sound_profile} />
                <SpecCard label="Bass Level" value={headphone.bass_level} />
                <SpecCard label="Noise Cancellation" value={headphone.noise_cancellation} />
                <SpecCard label="Price" value={`$${headphone.price}`} />
              </div>
            </div>

            {/* Why This Matches */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Why We Recommend This</h3>
              <div className="p-6 rounded-2xl bg-gradient-to-br from-sonic-pink/10 to-sonic-coral/10 border border-sonic-pink/20">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-sonic-pink flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/80">
                      Perfect for <span className="text-sonic-pink font-medium">{headphone.use_case}</span> listening
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-sonic-pink flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/80">
                      {headphone.sound_profile} sound signature matches your taste
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-sonic-pink flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <span className="text-white/80">
                      Highly rated by {headphone.user_reviews} users ({headphone.user_rating}/5.0)
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-sonic-pink to-sonic-red text-white font-semibold text-lg hover:shadow-lg hover:shadow-sonic-pink/25 transition-all">
              Learn More
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function SoundBarLarge({ label, level }: { label: string; level: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/60 text-sm font-medium">{label}</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((dot) => (
            <div
              key={dot}
              className={`w-2 h-2 rounded-full transition-colors ${
                dot <= level ? 'bg-sonic-pink' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-sonic-pink to-sonic-coral rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(level / 5) * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function SpecCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
      <p className="text-white/40 text-xs mb-1">{label}</p>
      <p className="text-white font-medium">{value}</p>
    </div>
  );
}

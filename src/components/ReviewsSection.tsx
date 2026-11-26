import {CheckCircle2, MessageSquarePlus, Star} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {FormEvent, useState} from 'react';
import {
  CATEGORY_LABELS,
  ReviewFormInput,
  ReviewItem,
  ReviewStats,
  ServiceCategory,
  filterReviews,
  validateReviewInput,
} from '../utils/workshopLogic';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
  stats: ReviewStats;
  onAddReview: (review: ReviewItem) => void;
}

const FILTER_KEYS: ServiceCategory[] = ['all', 'engine', 'custom', 'apparel'];

export function ReviewsSection({
  reviews,
  stats,
  onAddReview,
}: ReviewsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const [formState, setFormState] = useState<ReviewFormInput>({
    author: '',
    bikeModel: '',
    category: 'engine',
    rating: 5,
    comment: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ReviewFormInput, string>>
  >({});

  const visibleReviews = filterReviews(reviews, activeCategory);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateReviewInput(formState);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const newReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: formState.author.trim(),
      bikeModel: formState.bikeModel.trim(),
      category: formState.category,
      rating: formState.rating,
      dateLabel: 'November 2026',
      serviceDone: CATEGORY_LABELS[formState.category],
      comment: formState.comment.trim(),
    };

    onAddReview(newReview);
    setActiveCategory('all');
    setErrors({});
    setFormState({
      author: '',
      bikeModel: '',
      category: 'engine',
      rating: 5,
      comment: '',
    });
    setFormOpen(false);
    setSubmittedNotice(`Ulasan dari ${newReview.author} berhasil ditambahkan.`);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-white/8 bg-[#0B0B0C] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#D97706]">
              Reviews
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
              Catatan Rider Setelah Keluar Bengkel
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A19E95]">
              Pengalaman langsung para pengendara motor besar setelah servis,
              penyetelan performa, dan kunjungan ke bengkel di Ciawi.
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#131316] p-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-display text-5xl font-bold text-[#F4F3EF] tabular-nums">
                    {stats.average.toFixed(1)}
                  </span>
                  <span className="ml-1.5 text-sm text-[#A19E95]">/ 5.0</span>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-[#D97706]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#A19E95] tabular-nums">
                    {stats.total} ulasan terverifikasi
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                {stats.distribution.map((row) => (
                  <div
                    key={row.stars}
                    className="flex items-center gap-3 text-xs font-mono tabular-nums"
                  >
                    <span className="w-8 text-[#D6D3CD]">{row.stars}★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-[#D97706] transition-all duration-300"
                        style={{width: `${row.percentage}%`}}
                      />
                    </div>
                    <span className="w-6 text-right text-[#A19E95]">
                      {row.count}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormOpen((prev) => !prev);
                  setSubmittedNotice(null);
                }}
                aria-expanded={formOpen}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F4F3EF] transition-colors hover:border-[#D97706]/60 hover:bg-white/5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <MessageSquarePlus className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                <span>{formOpen ? 'Tutup Form Ulasan' : 'Tulis Ulasan'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div
                role="group"
                aria-label="Filter kategori ulasan"
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#131316] p-1 border border-white/8"
              >
                {FILTER_KEYS.map((key) => {
                  const isActive = activeCategory === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveCategory(key)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706] ${
                        isActive
                          ? 'bg-[#D97706] text-[#0B0B0C] font-semibold'
                          : 'text-[#A19E95] hover:text-[#F4F3EF]'
                      }`}
                    >
                      {CATEGORY_LABELS[key]}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-[#A19E95] tabular-nums">
                Menampilkan {visibleReviews.length} ulasan
              </span>
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-lg border border-[#D97706]/40 bg-[#D97706]/10 px-4 py-3 text-sm text-[#F4F3EF]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                <span>{submittedNotice}</span>
              </div>
            )}

            <AnimatePresence initial={false}>
              {formOpen && (
                <motion.form
                  onSubmit={handleSubmit}
                  initial={{opacity: 0, y: -10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                  noValidate
                  className="mt-6 rounded-xl border border-white/15 bg-[#131316] p-6"
                >
                  <h3 className="font-display text-xl font-bold text-[#F4F3EF]">
                    Bagikan Pengalaman Servis Anda
                  </h3>
                  <p className="mt-1 text-xs text-[#A19E95]">
                    Ulasan membantu sesama anak motor menemukan penanganan yang tepat.
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="review-author"
                        className="block text-xs font-medium text-[#D6D3CD]"
                      >
                        Nama Rider
                      </label>
                      <input
                        id="review-author"
                        type="text"
                        value={formState.author}
                        onChange={(e) =>
                          setFormState((prev) => ({...prev, author: e.target.value}))
                        }
                        placeholder="Contoh: Bima Santoso"
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                      />
                      {errors.author && (
                        <p className="mt-1 text-xs text-red-400">{errors.author}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-bike"
                        className="block text-xs font-medium text-[#D6D3CD]"
                      >
                        Tipe Motor
                      </label>
                      <input
                        id="review-bike"
                        type="text"
                        value={formState.bikeModel}
                        onChange={(e) =>
                          setFormState((prev) => ({...prev, bikeModel: e.target.value}))
                        }
                        placeholder="Contoh: Harley-Davidson Fat Boy"
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                      />
                      {errors.bikeModel && (
                        <p className="mt-1 text-xs text-red-400">{errors.bikeModel}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-category"
                        className="block text-xs font-medium text-[#D6D3CD]"
                      >
                        Kategori Layanan
                      </label>
                      <select
                        id="review-category"
                        value={formState.category}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            category: e.target.value as Exclude<ServiceCategory, 'all'>,
                          }))
                        }
                        className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] focus:border-[#D97706] focus:outline-none"
                      >
                        <option value="engine">Engine & Tune-Up</option>
                        <option value="custom">Custom & Restoration</option>
                        <option value="apparel">Apparel & Parts</option>
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#D6D3CD]">
                        Penilaian Bintang
                      </span>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const selected = starValue <= formState.rating;
                          return (
                            <button
                              key={starValue}
                              type="button"
                              aria-label={`Pilih ${starValue} bintang`}
                              onClick={() =>
                                setFormState((prev) => ({...prev, rating: starValue}))
                              }
                              className={`flex h-10 w-10 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                                selected
                                  ? 'border-[#D97706] bg-[#D97706]/15 text-[#D97706]'
                                  : 'border-white/12 bg-[#0B0B0C] text-[#6E6B64] hover:text-[#D6D3CD]'
                              }`}
                            >
                              <Star
                                className={`h-4 w-4 ${selected ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                      {errors.rating && (
                        <p className="mt-1 text-xs text-red-400">{errors.rating}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="review-comment"
                      className="block text-xs font-medium text-[#D6D3CD]"
                    >
                      Ulasan Anda
                    </label>
                    <textarea
                      id="review-comment"
                      rows={3}
                      value={formState.comment}
                      onChange={(e) =>
                        setFormState((prev) => ({...prev, comment: e.target.value}))
                      }
                      placeholder="Ceritakan hasil penyetelan mesin, kerapian bengkel, atau kualitas apparel..."
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                    />
                    {errors.comment && (
                      <p className="mt-1 text-xs text-red-400">{errors.comment}</p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setFormOpen(false);
                        setErrors({});
                      }}
                      className="min-h-[40px] rounded-md border border-white/12 px-4 py-2 text-sm font-medium text-[#D6D3CD] transition-colors hover:bg-white/5 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="min-h-[40px] rounded-md bg-[#D97706] px-5 py-2 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#E58A1E] cursor-pointer"
                    >
                      Kirim Ulasan
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {visibleReviews.length === 0 ? (
              <div className="mt-6 rounded-xl border border-white/10 bg-[#131316] p-8 text-center">
                <p className="text-sm font-medium text-[#F4F3EF]">
                  Belum ada ulasan pada kategori ini.
                </p>
                <p className="mt-1 text-xs text-[#A19E95]">
                  Jadilah rider pertama yang menuliskan catatan servis untuk kategori ini.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {visibleReviews.map((review) => (
                    <motion.article
                      key={review.id}
                      layout
                      initial={{opacity: 0, y: 12}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, scale: 0.98}}
                      transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                      className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131316] p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#D97706]">
                            {review.serviceDone}
                          </span>
                          <div
                            className="flex shrink-0 items-center gap-0.5 text-[#D97706]"
                            aria-label={`Rating ${review.rating} dari 5 bintang`}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-3.5 w-3.5 ${
                                  star <= review.rating
                                    ? 'fill-current'
                                    : 'text-[#3A3936]'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#D6D3CD]">
                          “{review.comment}”
                        </p>
                      </div>

                      <div className="mt-5 border-t border-white/8 pt-4">
                        <p className="text-sm font-semibold text-[#F4F3EF]">
                          {review.author}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#A19E95]">
                          <span>{review.bikeModel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{review.dateLabel}</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

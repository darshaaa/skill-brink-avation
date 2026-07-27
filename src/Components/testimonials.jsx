import { Star, Quote } from "lucide-react";
import Navbar from "../Router/Navbar";

// Updated Reviews List
const REVIEWS = [
  {
    id: 1,
    name: "Saraswathi Karnam",
    timeAgo: "Recent",
    role: "Trainee",
    rating: 5,
    comment:
      "It makes me happy to be a part of skill brink thanks for the opportunity",
  },
  {
    id: 2,
    name: "Shubhashri N P",
    timeAgo: "4 years ago",
    role: "Aviation Aspirant",
    rating: 5,
    comment:
      "Dreamed of working in International airport and airline companies. Join Skill-Brink for the best training and placement in top companies like Indigo, SpiceJet, and Air India. It has NSDC certified trainers with a minimum of 10+ years of experience in the aviation field and it also provides a written agreement with 100% placement assistance with a money back guarantee. Skill-Brink is the best place to start your aviation career. #skillbrink",
  },
  {
    id: 3,
    name: "Arun kumar B S",
    timeAgo: "4 years ago",
    role: "Reviewer",
    rating: 5,
    comment: "No comments",
  },
  {
    id: 4,
    name: "Sumukh Shivani",
    timeAgo: "4 years ago",
    role: "Enquirer",
    rating: 5,
    comment:
      "Can I know what is the use of this institute because I get a call from this institute",
  },
];

export default function ContactUsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0E2340] font-sans antialiased selection:bg-[#2E8BC0] selection:text-white">
      <Navbar />
      <section className="py-16 bg-slate-100/70 border-t border-slate-200/60 px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F2871A]/30 bg-[#F2871A]/10 px-3.5 py-1 text-xs font-bold tracking-widest text-[#F2871A] uppercase">
              <Quote className="h-3.5 w-3.5" /> Reviews
            </span>

            <p className="text-xs sm:text-sm text-slate-500">
              Read authentic feedback and enquiries from our community.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 mb-3 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic mb-4">
                    "{review.comment}"
                  </p>
                </div>

                {/* Reviewer Details */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="font-bold text-[#0E2340] text-sm">
                    {review.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#2E8BC0]">
                    {review.timeAgo}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

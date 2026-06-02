import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, Clock, Send, FileText, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const jobs = [
  {
    id: 1,
    title: "Site Engineer",
    loc: "Nanded, Maharashtra",
    type: "Full-time",
    exp: "3–5 Years",
    dept: "Engineering",
    req: ["B.E. Civil Engineering", "AutoCAD Proficiency", "Experience in commercial structures"],
  },
  {
    id: 2,
    title: "Project Manager",
    loc: "Nanded, Maharashtra",
    type: "Full-time",
    exp: "7–10 Years",
    dept: "Management",
    req: ["B.E. / M.Tech Civil", "PMP Certification preferred", "Team leadership experience"],
  },
  {
    id: 3,
    title: "Civil Estimator",
    loc: "Nanded, Maharashtra",
    type: "Full-time",
    exp: "2–4 Years",
    dept: "Finance",
    req: ["Diploma/Degree in Civil Engineering", "Expert in quantity surveying", "Knowledge of material rates"],
  },
  {
    id: 4,
    title: "AutoCAD Draftsman",
    loc: "Nanded, Maharashtra",
    type: "Full-time",
    exp: "1–3 Years",
    dept: "Design",
    req: ["ITI / Diploma", "Expert in 2D & 3D AutoCAD", "Detail-oriented"],
  },
];

export default function Careers() {
  const { toast } = useToast();
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Careers | Manthan Infracare";
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedJob ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedJob]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedJob(null);
      toast({
        title: "Application Submitted",
        description: "Our HR team will review your profile and contact you soon.",
      });
    }, 1500);
  };

  return (
    <div className="w-full pt-16">

      {/* ── Hero ── */}
      <section className="py-14 sm:py-18 md:py-20 bg-black/30 text-center border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(212,168,64,0.07)_0%,transparent_60%)]" />
        <div className="container relative z-10 mx-auto px-4">
          <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-3">Join Our Family</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 text-white">Join Our Team</h1>
          <p className="text-sm sm:text-base md:text-lg text-primary/90 max-w-xl mx-auto font-medium">
            Build your career while building the future of Maharashtra.
          </p>
        </div>
      </section>

      {/* ── Culture blurb ── */}
      <section className="py-10 sm:py-14 md:py-16 border-b border-border">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            At Manthan Infracare, we believe that our people are our greatest asset. We invest in professional growth, offer competitive compensation, and maintain a culture where your work directly shapes the skyline of Maharashtra.
          </p>
        </div>
      </section>

      {/* ── Job Listings ── */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-primary font-semibold tracking-widest uppercase text-xs sm:text-sm mb-2">Open Positions</p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-3">Current Openings</h2>
            <p className="text-muted-foreground text-sm sm:text-base">We are always looking for talented professionals to join our growing family.</p>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-2xl p-5 sm:p-6 md:p-8 hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(212,168,64,0.08)] group"
                data-testid={`card-job-${job.id}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 uppercase tracking-wider">
                        {job.dept}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1"><MapPin size={13} className="text-primary" /> {job.loc}</span>
                      <span className="flex items-center gap-1"><Clock size={13} className="text-primary" /> {job.type}</span>
                      <span className="flex items-center gap-1"><Briefcase size={13} className="text-primary" /> {job.exp}</span>
                    </div>
                    <ul className="space-y-1">
                      {job.req.map((req, j) => (
                        <li key={j} className="text-xs sm:text-sm text-white/60 flex items-center gap-2">
                          <ChevronRight size={12} className="text-primary/50 shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    onClick={() => setSelectedJob(job.title)}
                    className="bg-primary/10 text-primary border border-primary hover:bg-primary hover:text-primary-foreground shrink-0 px-6 h-10 sm:h-11 text-sm font-semibold transition-all w-full sm:w-auto"
                    data-testid={`button-apply-${job.id}`}
                  >
                    Apply Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Application Modal ── */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-t-2xl sm:rounded-2xl w-full sm:max-w-xl p-5 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-white transition-colors p-1"
                data-testid="button-modal-close"
              >
                <X size={20} />
              </button>

              <h2 className="text-xl sm:text-2xl font-bold mb-1">Apply for {selectedJob}</h2>
              <p className="text-muted-foreground text-xs sm:text-sm mb-5 sm:mb-7">Fill in your details and attach your resume.</p>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium">Full Name</label>
                    <Input required placeholder="John Doe" className="bg-background border-border h-10 sm:h-11 text-sm" data-testid="input-apply-name" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs sm:text-sm font-medium">Email</label>
                    <Input required type="email" placeholder="john@example.com" className="bg-background border-border h-10 sm:h-11 text-sm" data-testid="input-apply-email" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium">Phone Number</label>
                  <Input required type="tel" placeholder="+91 98765 43210" className="bg-background border-border h-10 sm:h-11 text-sm" data-testid="input-apply-phone" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium">Resume (PDF)</label>
                  <div className="border-2 border-dashed border-border rounded-xl p-5 sm:p-7 text-center bg-background hover:border-primary/40 transition-colors cursor-pointer group relative">
                    <FileText className="w-7 h-7 sm:w-9 sm:h-9 text-muted-foreground mx-auto mb-2 group-hover:text-primary transition-colors" />
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium">Click to upload or drag and drop</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground/50 mt-1">PDF up to 5MB</p>
                    <Input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" data-testid="input-apply-resume" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium">Cover Letter (Optional)</label>
                  <Textarea
                    placeholder="Why are you a good fit for this role?"
                    className="bg-background border-border min-h-[80px] sm:min-h-[100px] resize-none text-sm"
                    data-testid="textarea-apply-cover"
                  />
                </div>

                <Button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 sm:h-12 text-sm sm:text-base font-bold gap-2"
                  data-testid="button-apply-submit"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

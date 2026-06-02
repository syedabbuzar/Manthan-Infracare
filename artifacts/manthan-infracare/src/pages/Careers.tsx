import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, Clock, Send, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const jobs = [
  { id: 1, title: "Site Engineer", loc: "Nanded, Maharashtra", type: "Full-time", exp: "3-5 Years", req: ["B.E. Civil Engineering", "AutoCAD Proficiency", "Experience in commercial structures"] },
  { id: 2, title: "Project Manager", loc: "Nanded, Maharashtra", type: "Full-time", exp: "7-10 Years", req: ["B.E. / M.Tech Civil", "PMP Certification preferred", "Team leadership experience"] },
  { id: 3, title: "Civil Estimator", loc: "Nanded, Maharashtra", type: "Full-time", exp: "2-4 Years", req: ["Diploma/Degree in Civil Engineering", "Expert in quantity surveying", "Knowledge of material rates"] },
  { id: 4, title: "AutoCAD Draftsman", loc: "Nanded, Maharashtra", type: "Full-time", exp: "1-3 Years", req: ["ITI / Diploma", "Expert in 2D & 3D AutoCAD", "Detail-oriented"] },
];

export default function Careers() {
  const { toast } = useToast();
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Careers | Manthan Infracare";
  }, []);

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
    <div className="w-full pt-20">
      <section className="py-24 bg-card/30 text-center border-b border-border">
        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Join Our Team</h1>
        <p className="text-xl text-primary max-w-2xl mx-auto font-medium">Build your career while building the future of Maharashtra.</p>
      </section>
      
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
            <p className="text-muted-foreground">We are always looking for talented professionals to join our growing family.</p>
          </div>

          <div className="space-y-6">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div>
                  <h3 className="text-2xl font-bold mb-3">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><MapPin size={16} className="text-primary"/> {job.loc}</span>
                    <span className="flex items-center gap-1"><Clock size={16} className="text-primary"/> {job.type}</span>
                    <span className="flex items-center gap-1"><Briefcase size={16} className="text-primary"/> {job.exp}</span>
                  </div>
                  <ul className="space-y-1">
                    {job.req.map((req, j) => (
                      <li key={j} className="text-sm text-gray-300 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button 
                  onClick={() => setSelectedJob(job.title)}
                  className="bg-primary/10 text-primary border border-primary hover:bg-primary hover:text-primary-foreground md:shrink-0 px-8 py-6 h-auto text-lg"
                >
                  Apply Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl w-full max-w-2xl p-6 md:p-10 shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-3xl font-bold mb-2">Apply for {selectedJob}</h2>
              <p className="text-muted-foreground mb-8">Please fill in your details and attach your resume.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input required placeholder="John Doe" className="bg-background border-border h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input required type="email" placeholder="john@example.com" className="bg-background border-border h-12" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input required type="tel" placeholder="+91 98765 43210" className="bg-background border-border h-12" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Resume (PDF)</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-background hover:bg-background/80 transition-colors cursor-pointer group">
                    <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-2 group-hover:text-primary transition-colors" />
                    <p className="text-sm text-muted-foreground font-medium">Click to upload or drag and drop</p>
                    <Input type="file" required accept=".pdf" className="hidden" id="resume-upload" />
                    <label htmlFor="resume-upload" className="absolute inset-0 cursor-pointer"></label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Cover Letter (Optional)</label>
                  <Textarea placeholder="Why are you a good fit for this role?" className="bg-background border-border min-h-[100px] resize-none" />
                </div>

                <Button disabled={isSubmitting} type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-lg font-bold mt-4">
                  {isSubmitting ? "Submitting..." : "Submit Application"} <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

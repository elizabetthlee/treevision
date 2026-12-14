import { motion } from "framer-motion";
import { Scan, Video, TreePine, Timer, BarChart3, SkipForward } from "lucide-react";

const features = [
  {
    icon: Scan,
    title: "Tree Detection",
    description: "See a green box around each tree the model finds in your photo.",
  },
  {
    icon: Video,
    title: "Frame Selection",
    description: "Pause a video and choose Detect Frame to inspect one view in detail.",
  },
  {
    icon: TreePine,
    title: "Tree Labels",
    description: "Review suggested tree types. The model can use a general tree label when the type is unclear.",
  },
  {
    icon: Timer,
    title: "Auto Detect",
    description: "Sample a frame every three seconds while the video plays.",
  },
  {
    icon: SkipForward,
    title: "Playback Controls",
    description: "Jump forward or back five seconds to compare different views.",
  },
  {
    icon: BarChart3,
    title: "Detection Summary",
    description: "Check the tree count, average confidence and number of distinct labels for each result.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary font-display text-sm font-medium tracking-widest uppercase">
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4">
            Explore the Results
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Inspect a single image or follow changes in the view as a video plays.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-xl p-7 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

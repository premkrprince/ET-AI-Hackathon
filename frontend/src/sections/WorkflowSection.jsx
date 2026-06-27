import { motion } from 'framer-motion';
import { workflowStages } from '../utils/workflowData';
import { containerVariants } from '../utils/workflowAnimations';
import WorkflowCard from '../components/WorkflowCard';

export default function WorkflowSection() {
  return (
    <section className="py-32 bg-[#050816] relative overflow-hidden" id="workflow">
      {/* Background HUD */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00F5FF_1px,transparent_1px),linear-gradient(to_bottom,#00F5FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-mono text-[#00F5FF] mb-4 uppercase tracking-[0.2em]">HOW OUR AI THINKS</h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Intelligent Multi-Stage AI Pipeline</h1>
        </div>

        {/* Horizontal Pipeline */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-center gap-6"
        >
          {workflowStages.map((stage, index) => (
            <div key={stage.id} className="flex items-center flex-col lg:flex-row gap-6 w-full lg:w-auto">
              <WorkflowCard stage={stage} index={index} />
              {index < workflowStages.length - 1 && (
                <div className="h-10 w-px lg:w-16 lg:h-px bg-gradient-to-b lg:bg-gradient-to-r from-[#7B2EFF] to-[#00F5FF]" />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

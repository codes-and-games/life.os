import { motion } from 'framer-motion';
import { Eye, Target, Calendar, TrendingUp, Star } from 'lucide-react';
import AnimatedCard from '../components/AnimatedCard';
import EditableText from '../components/EditableText';
import ProgressBar from '../components/ProgressBar';
import useStore from '../store/useStore';

// Tailwind color mapping for dynamic classes
const colorMap = {
  green: 'emerald',
  blue: 'blue',
  purple: 'purple',
  orange: 'orange',
};

const Vision = () => {
  const { visions, updateVision } = useStore();

  // Show message if no visions
  if (!visions || visions.length === 0) {
    return (
      <div className="p-8 text-center text-dark-400">
        No visions found. Add a vision to get started!
      </div>
    );
  }

  // Helper functions
  const getProgressColor = (progress) => {
    if (progress >= 80) return 'green';
    if (progress >= 60) return 'blue';
    if (progress >= 40) return 'purple';
    return 'orange';
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Career': return Target;
      case 'Finance': return TrendingUp;
      case 'Personal': return Star;
      default: return Eye;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    if (isNaN(date)) return 'N/A';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Most advanced vision
  const mostAdvanced = visions.length > 0
    ? visions.reduce((prev, current) => (prev.progress > current.progress ? prev : current))
    : null;

  // Next deadline vision
  const nextDeadline = visions.length > 0
    ? visions.reduce((prev, current) => (new Date(prev.targetDate) < new Date(current.targetDate) ? prev : current))
    : null;

  // Most active category
  const categoryCounts = visions.reduce((acc, vision) => {
    acc[vision.category] = (acc[vision.category] || 0) + 1;
    return acc;
  }, {});
  const mostActiveCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  // Average progress
  const avgProgress = visions.length > 0
    ? Math.round(visions.reduce((sum, v) => sum + v.progress, 0) / visions.length)
    : 0;

  // Near completion count
  const nearCompletion = visions.filter(v => v.progress >= 75).length;

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-2 flex items-center">
          <Eye className="w-10 h-10 text-purple-400 mr-4" />
          Vision Board
        </h1>
        <p className="text-dark-400 text-lg">
          Your long-term aspirations and the roadmap to achieve them. Click to edit any vision.
        </p>
      </motion.div>

      {/* Vision Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatedCard delay={0.1}>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-blue-400 mb-2">{visions.length}</h3>
            <p className="text-dark-300">Active Visions</p>
          </div>
        </AnimatedCard>
        <AnimatedCard delay={0.2}>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-emerald-400 mb-2">
              {avgProgress}%
            </h3>
            <p className="text-dark-300">Average Progress</p>
          </div>
        </AnimatedCard>
        <AnimatedCard delay={0.3}>
          <div className="text-center">
            <h3 className="text-3xl font-bold text-purple-400 mb-2">
              {nearCompletion}
            </h3>
            <p className="text-dark-300">Near Completion</p>
          </div>
        </AnimatedCard>
      </div>

      {/* Vision Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {visions.map((vision, index) => {
          const progressColor = getProgressColor(vision.progress);
          const twColor = colorMap[progressColor];
          const CategoryIcon = getCategoryIcon(vision.category);

          return (
            <motion.div
              key={vision.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.2 }}
            >
              <AnimatedCard className="h-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-xl bg-${twColor}-500/20`}>
                      <CategoryIcon className={`w-6 h-6 text-${twColor}-400`} />
                    </div>
                    <div>
                      <span className={`px-3 py-1 bg-${twColor}-500/20 text-${twColor}-400 text-xs font-medium rounded-full`}>
                        {vision.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-dark-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>Target: {formatDate(vision.targetDate)}</span>
                  </div>
                </div>

                <EditableText
                  value={vision.title}
                  onSave={(value) => updateVision(vision.id, { title: value })}
                  className="text-2xl font-bold text-white mb-4"
                  placeholder="Vision title..."
                />

                <EditableText
                  value={vision.description}
                  onSave={(value) => updateVision(vision.id, { description: value })}
                  className="text-dark-300 leading-relaxed mb-6"
                  placeholder="Describe your vision in detail..."
                  multiline
                  maxLength={500}
                />

                <div className="space-y-4">
                  <ProgressBar
                    progress={vision.progress}
                    color={progressColor}
                    className="mb-4"
                  />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-dark-400">Time remaining</span>
                    <span className="text-white font-medium">
                      {vision.targetDate
                        ? Math.max(0, Math.ceil((new Date(vision.targetDate) - new Date()) / (1000 * 60 * 60 * 24)))
                        : 'N/A'} days
                    </span>
                  </div>
                </div>

                {/* Milestones */}
                <div className="mt-6 pt-4 border-t border-dark-700/30">
                  <h4 className="text-sm font-medium text-dark-300 mb-3">Key Milestones</h4>
                  <div className="space-y-2">
                    {vision.progress >= 25 && (
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="text-dark-300">Foundation established</span>
                      </div>
                    )}
                    {vision.progress >= 50 && (
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-dark-300">Halfway milestone reached</span>
                      </div>
                    )}
                    {vision.progress >= 75 && (
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-dark-300">Final stretch activated</span>
                      </div>
                    )}
                    {vision.progress < 100 && (
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-dark-500 rounded-full"></div>
                        <span className="text-dark-500">Vision completion pending</span>
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedCard>
            </motion.div>
          );
        })}
      </div>

      {/* Vision Insights */}
      <AnimatedCard delay={1.2}>
        <h3 className="text-xl font-bold text-white mb-6 flex items-center">
          <TrendingUp className="w-6 h-6 text-blue-400 mr-3" />
          Vision Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-dark-700/30 rounded-xl">
            <h4 className="text-lg font-semibold text-emerald-400 mb-2">Most Advanced</h4>
            <p className="text-white">{mostAdvanced ? mostAdvanced.title : 'N/A'}</p>
            <p className="text-sm text-dark-400 mt-1">
              {mostAdvanced ? mostAdvanced.progress : 0}% complete
            </p>
          </div>
          <div className="text-center p-4 bg-dark-700/30 rounded-xl">
            <h4 className="text-lg font-semibold text-blue-400 mb-2">Next Deadline</h4>
            <p className="text-white">
              {nextDeadline ? nextDeadline.title : 'N/A'}
            </p>
            <p className="text-sm text-dark-400 mt-1">
              Due {nextDeadline ? formatDate(nextDeadline.targetDate) : 'N/A'}
            </p>
          </div>
          <div className="text-center p-4 bg-dark-700/30 rounded-xl">
            <h4 className="text-lg font-semibold text-purple-400 mb-2">Focus Area</h4>
            <p className="text-white">{mostActiveCategory}</p>
            <p className="text-sm text-dark-400 mt-1">Most active category</p>
          </div>
        </div>
      </AnimatedCard>
    </div>
  );
};

export default Vision;
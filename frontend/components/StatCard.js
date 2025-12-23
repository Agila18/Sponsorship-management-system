'use client';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({
    title,
    value,
    icon: Icon,
    trend,
    trendValue,
    gradient = 'from-primary-500 to-primary-600',
    index = 0
}) {
    const isPositiveTrend = trend === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="glass-card p-6 hover:shadow-premium transition-all duration-300"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-600 mb-1">
                        {title}
                    </p>
                    <h3 className="text-3xl font-bold text-neutral-900">
                        {value}
                    </h3>
                </div>

                {/* Icon */}
                <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`p-3 rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}
                >
                    <Icon className="w-6 h-6 text-white" />
                </motion.div>
            </div>

            {/* Trend Indicator */}
            {trend && (
                <div className="flex items-center gap-2">
                    <div className={`
            flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold
            ${isPositiveTrend
                            ? 'bg-success-100 text-success-700'
                            : 'bg-danger-100 text-danger-700'
                        }
          `}>
                        {isPositiveTrend ? (
                            <TrendingUp className="w-3 h-3" />
                        ) : (
                            <TrendingDown className="w-3 h-3" />
                        )}
                        <span>{trendValue}</span>
                    </div>
                    <span className="text-xs text-neutral-500">vs last month</span>
                </div>
            )}
        </motion.div>
    );
}

'use client';
import { motion } from 'framer-motion';
import { ProfileImage } from './ImagePlaceholder';
import {
    UserPlus, FileCheck, DollarSign, Calendar,
    Trophy, AlertCircle
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function RecentActivity({ activities = [] }) {
    const getActivityIcon = (type) => {
        const icons = {
            sponsor_added: UserPlus,
            contract_signed: FileCheck,
            payment_received: DollarSign,
            match_scheduled: Calendar,
            match_completed: Trophy,
            contract_expiring: AlertCircle
        };
        return icons[type] || AlertCircle;
    };

    const getActivityColor = (type) => {
        const colors = {
            sponsor_added: 'from-primary-500 to-primary-600',
            contract_signed: 'from-success-500 to-success-600',
            payment_received: 'from-warning-500 to-warning-600',
            match_scheduled: 'from-primary-500 to-primary-600',
            match_completed: 'from-accent-500 to-accent-600',
            contract_expiring: 'from-danger-500 to-danger-600'
        };
        return colors[type] || 'from-neutral-500 to-neutral-600';
    };

    if (!activities || activities.length === 0) {
        return (
            <div className="glass-card p-8 text-center">
                <AlertCircle className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
                <p className="text-neutral-600">No recent activity</p>
            </div>
        );
    }

    return (
        <div className="glass-card p-6">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
                Recent Activity
            </h3>

            <div className="space-y-4">
                {activities.map((activity, index) => {
                    const Icon = getActivityIcon(activity.type);
                    const gradient = getActivityColor(activity.type);

                    return (
                        <motion.div
                            key={activity.id || index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-4 rounded-xl hover:bg-neutral-50 transition-colors group"
                        >
                            {/* Icon */}
                            <div className={`
                p-3 rounded-xl bg-gradient-to-br ${gradient} 
                shadow-lg group-hover:scale-110 transition-transform
              `}>
                                <Icon className="w-5 h-5 text-white" />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-neutral-900 mb-1">
                                    {activity.title}
                                </p>
                                <p className="text-sm text-neutral-600 mb-2">
                                    {activity.description}
                                </p>
                                <p className="text-xs text-neutral-500">
                                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                                </p>
                            </div>

                            {/* Avatar (if available) */}
                            {activity.avatar && (
                                <ProfileImage
                                    src={activity.avatar}
                                    name={activity.userName}
                                    size="sm"
                                />
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

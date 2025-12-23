'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Trophy, Calendar, Clock, MapPin, AlignLeft, Users } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function EditMatchPage() {
    const router = useRouter();
    const params = useParams();
    const { showSuccess, showError } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        sport: 'Football',
        date: '',
        time: '',
        venue: '',
        description: '',
        expected_audience: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchMatch();
    }, [params.id]);

    const fetchMatch = async () => {
        try {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Mock Data
            setFormData({
                name: 'Championship Final',
                sport: 'Football',
                date: '2025-12-28',
                time: '18:00',
                venue: 'National Stadium',
                description: 'The big final game.',
                expected_audience: '50000'
            });
        } catch (error) {
            showError('Failed to load match');
        } finally {
            setLoading(false);
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Match name is required';
        if (!formData.date) newErrors.date = 'Date is required';
        if (!formData.time) newErrors.time = 'Time is required';
        if (!formData.venue.trim()) newErrors.venue = 'Venue is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            showError('Please fix the errors');
            return;
        }
        try {
            setSaving(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            showSuccess('Match updated successfully!');
            router.push('/matches/list');
        } catch (error) {
            showError('Failed to update match');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="section-container"><LoadingSpinner size="lg" text="Loading match..." fullScreen /></div>;
    }

    return (
        <div className="section-container">
            <Button variant="ghost" icon={ArrowLeft} onClick={() => router.back()} className="mb-6">
                Back
            </Button>

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-neutral-900 mb-2">Edit Match</h1>
                <p className="text-neutral-600">Update match details</p>
            </div>

            <div className="max-w-3xl">
                <form onSubmit={handleSubmit} className="glass-card p-8 space-y-8">

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <Trophy className="w-5 h-5" />
                            Event Details
                        </h3>
                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Match Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`input-premium ${errors.name ? 'border-danger-500' : ''}`}
                                />
                                {errors.name && <p className="input-error">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="input-label">Sport Type *</label>
                                <select
                                    name="sport"
                                    value={formData.sport}
                                    onChange={handleChange}
                                    className="select-premium"
                                >
                                    <option value="Football">Football</option>
                                    <option value="Cricket">Cricket</option>
                                    <option value="Basketball">Basketball</option>
                                    <option value="Tennis">Tennis</option>
                                    <option value="Volleyball">Volleyball</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="divider" />

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            Time & Location
                        </h3>
                        <div className="form-spacing">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Date *</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.date ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.date && <p className="input-error">{errors.date}</p>}
                                </div>
                                <div>
                                    <label className="input-label">Time *</label>
                                    <input
                                        type="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.time ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.time && <p className="input-error">{errors.time}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="input-label">Venue *</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                    <input
                                        type="text"
                                        name="venue"
                                        value={formData.venue}
                                        onChange={handleChange}
                                        className={`input-premium pl-12 ${errors.venue ? 'border-danger-500' : ''}`}
                                    />
                                </div>
                                {errors.venue && <p className="input-error">{errors.venue}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="divider" />

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <AlignLeft className="w-5 h-5" />
                            Additional Info
                        </h3>
                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={3}
                                    className="textarea-premium"
                                />
                            </div>
                            <div>
                                <label className="input-label">Expected Audience</label>
                                <div className="relative">
                                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                    <input
                                        type="number"
                                        name="expected_audience"
                                        value={formData.expected_audience}
                                        onChange={handleChange}
                                        className="input-premium pl-12"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6">
                        <Button type="button" variant="secondary" onClick={() => router.back()} fullWidth>Cancel</Button>
                        <Button type="submit" variant="primary" icon={Save} loading={saving} fullWidth>Update Match</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

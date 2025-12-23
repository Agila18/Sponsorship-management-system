'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, FileText, Calendar, DollarSign, AlignLeft, User, Trophy } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function CreateContractPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();
    const [loading, setLoading] = useState(false);
    const [activeStep, setActiveStep] = useState(1); // 1 for Select Entities, 2 for Contract Details
    const [formData, setFormData] = useState({
        sponsor_id: '',
        match_id: '',
        title: '',
        start_date: '',
        end_date: '',
        amount: '',
        terms: ''
    });
    const [errors, setErrors] = useState({});

    // Mock data for dropdowns
    const sponsors = [
        { id: 1, name: 'Nike' },
        { id: 2, name: 'Adidas' },
        { id: 3, name: 'Puma' }
    ];
    const matches = [
        { id: 1, name: 'Championship Final' },
        { id: 2, name: 'City Derby' }
    ];

    const validateForm = () => {
        const newErrors = {};
        if (!formData.sponsor_id) newErrors.sponsor_id = 'Sponsor is required';
        if (!formData.title.trim()) newErrors.title = 'Contract title is required';
        if (!formData.start_date) newErrors.start_date = 'Start date is required';
        if (!formData.end_date) newErrors.end_date = 'End date is required';
        if (!formData.amount) newErrors.amount = 'Amount is required';

        if (formData.start_date && formData.end_date) {
            if (new Date(formData.end_date) <= new Date(formData.start_date)) {
                newErrors.end_date = 'End date must be after start date';
            }
        }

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
            showError('Please check the form for errors');
            return;
        }

        try {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            showSuccess('Contract created successfully!');
            router.push('/contracts/list');
        } catch (error) {
            showError('Failed to create contract');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section-container">
            <Button variant="ghost" icon={ArrowLeft} onClick={() => router.back()} className="mb-6">
                Back
            </Button>

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-neutral-900 mb-2">Create Contract</h1>
                <p className="text-neutral-600">Draft a new sponsorship agreement</p>
            </div>

            <div className="max-w-3xl">
                <form onSubmit={handleSubmit} className="glass-card p-8 space-y-8">

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <User className="w-5 h-5" />
                            Party Selection
                        </h3>
                        <div className="form-spacing">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Sponsor *</label>
                                    <select
                                        name="sponsor_id"
                                        value={formData.sponsor_id}
                                        onChange={handleChange}
                                        className={`select-premium ${errors.sponsor_id ? 'border-danger-500' : ''}`}
                                    >
                                        <option value="">Select Sponsor</option>
                                        {sponsors.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                    {errors.sponsor_id && <p className="input-error">{errors.sponsor_id}</p>}
                                </div>
                                <div>
                                    <label className="input-label">Associated Match (Optional)</label>
                                    <select
                                        name="match_id"
                                        value={formData.match_id}
                                        onChange={handleChange}
                                        className="select-premium"
                                    >
                                        <option value="">Select Match</option>
                                        {matches.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="divider" />

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Contract Details
                        </h3>
                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Contract Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g., Annual Sponsorship Agreement"
                                    className={`input-premium ${errors.title ? 'border-danger-500' : ''}`}
                                />
                                {errors.title && <p className="input-error">{errors.title}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Start Date *</label>
                                    <input
                                        type="date"
                                        name="start_date"
                                        value={formData.start_date}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.start_date ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.start_date && <p className="input-error">{errors.start_date}</p>}
                                </div>
                                <div>
                                    <label className="input-label">End Date *</label>
                                    <input
                                        type="date"
                                        name="end_date"
                                        value={formData.end_date}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.end_date ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.end_date && <p className="input-error">{errors.end_date}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="input-label">Contract Amount *</label>
                                <div className="relative">
                                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        placeholder="50000"
                                        className={`input-premium pl-12 ${errors.amount ? 'border-danger-500' : ''}`}
                                    />
                                </div>
                                {errors.amount && <p className="input-error">{errors.amount}</p>}
                            </div>

                            <div>
                                <label className="input-label">Terms & Conditions</label>
                                <textarea
                                    name="terms"
                                    value={formData.terms}
                                    onChange={handleChange}
                                    rows={4}
                                    className="textarea-premium"
                                    placeholder="Enter key terms..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6">
                        <Button type="button" variant="secondary" onClick={() => router.back()} fullWidth>Cancel</Button>
                        <Button type="submit" variant="primary" icon={Save} loading={loading} fullWidth>Create Contract</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Building2, User, Save, ArrowLeft } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';
import { ProfileImage } from '@/components/ImagePlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';
import { api } from '@/services/api';
import { validateForm, validateEmail, validatePhone, validateRequired } from '@/utils/validation';
import { TIERS } from '@/utils/constants';

const validationRules = {
    name: [{ validator: validateRequired, message: 'Company name is required' }],
    contact_person: [{ validator: validateRequired, message: 'Contact person is required' }],
    email: [
        { validator: validateRequired, message: 'Email is required' },
        { validator: validateEmail, message: 'Invalid email format' }
    ],
    phone: [
        { validator: validateRequired, message: 'Phone is required' },
        { validator: validatePhone, message: 'Invalid phone format (min 10 digits)' }
    ],
    address: [{ validator: validateRequired, message: 'Address is required' }]
};

export default function EditSponsorPage() {
    const router = useRouter();
    const { id } = useParams();
    const { showSuccess, showError } = useToast();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        contact_person: '',
        email: '',
        phone: '',
        address: '',
        tier: 'Silver',
        logo: null,
        status: 'Active'
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchSponsor();
    }, [id]);

    const fetchSponsor = async () => {
        try {
            const data = await api.sponsors.getById(id);
            setFormData(data);
        } catch (error) {
            showError('Failed to fetch sponsor details');
            router.push('/sponsors/list');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { isValid, errors: newErrors } = validateForm(formData, validationRules);
        setErrors(newErrors);

        if (!isValid) {
            showError('Please fix the errors in the form');
            return;
        }

        try {
            setSubmitting(true);
            await api.sponsors.update(id, formData);

            showSuccess('Sponsor updated successfully!');
            router.push('/sponsors/list');
        } catch (error) {
            showError(error.message || 'Failed to update sponsor');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <LoadingSpinner size="lg" text="Loading Sponsor Details..." />
            </div>
        );
    }

    return (
        <div className="section-container">
            <Button variant="ghost" icon={ArrowLeft} onClick={() => router.back()} className="mb-6">Back</Button>

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-neutral-900 mb-2">Edit Sponsor</h1>
                <p className="text-neutral-600">Update sponsor details</p>
            </div>

            <div className="max-w-3xl">
                <form onSubmit={handleSubmit} className="glass-card p-8 space-y-8">
                    <div className="flex justify-center">
                        <ProfileImage src={formData.logo} name={formData.name || 'Sponsor'} size="xl" />
                    </div>
                    <div className="divider" />

                    {/* Same form structure as Add Page - in a real app, this would be a shared component */}
                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <Building2 className="w-5 h-5" /> Company Information
                        </h3>
                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Company Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`input-premium ${errors.name ? 'border-danger-500' : ''}`}
                                />
                                {errors.name && <p className="input-error">{errors.name}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Tier *</label>
                                    <select name="tier" value={formData.tier} onChange={handleChange} className="select-premium">
                                        {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="input-label">Status *</label>
                                    <select name="status" value={formData.status} onChange={handleChange} className="select-premium">
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="divider" />

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <User className="w-5 h-5" /> Contact Information
                        </h3>
                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Contact Person *</label>
                                <input
                                    type="text"
                                    name="contact_person"
                                    value={formData.contact_person}
                                    onChange={handleChange}
                                    className={`input-premium ${errors.contact_person ? 'border-danger-500' : ''}`}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.email ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.email && <p className="input-error">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className="input-label">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.phone ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.phone && <p className="input-error">{errors.phone}</p>}
                                </div>
                            </div>
                            <div>
                                <label className="input-label">Address *</label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows={3}
                                    className={`textarea-premium ${errors.address ? 'border-danger-500' : ''}`}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6">
                        <Button type="button" variant="secondary" onClick={() => router.back()} fullWidth>Cancel</Button>
                        <Button type="submit" variant="primary" icon={Save} loading={submitting} fullWidth>Update Sponsor</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

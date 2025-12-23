'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, CreditCard, FileText, Calendar } from 'lucide-react';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';

export default function RecordPaymentPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        contract_id: '',
        amount: '',
        payment_date: new Date().toISOString().split('T')[0],
        method: 'Bank Transfer',
        transaction_id: '',
        notes: ''
    });
    const [errors, setErrors] = useState({});

    // Mock Active Contracts
    const activeContracts = [
        { id: 1, title: 'Championship Sponsorship 2024 - Nike', amount: 50000, sponsor: 'Nike' },
        { id: 2, title: 'Kit Supplier Agreement - Adidas', amount: 120000, sponsor: 'Adidas' }
    ];

    const handleContractChange = (e) => {
        const contractId = e.target.value;
        const contract = activeContracts.find(c => c.id.toString() === contractId);
        setFormData(prev => ({
            ...prev,
            contract_id: contractId,
            amount: contract ? contract.amount : ''
        }));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.contract_id) newErrors.contract_id = 'Contract is required';
        if (!formData.amount) newErrors.amount = 'Amount is required';
        if (!formData.payment_date) newErrors.payment_date = 'Payment date is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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
            showSuccess('Payment recorded successfully!');
            router.push('/payments/history');
        } catch (error) {
            showError('Failed to record payment');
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
                <h1 className="text-4xl font-bold text-neutral-900 mb-2">Record Payment</h1>
                <p className="text-neutral-600">Register a new incoming payment</p>
            </div>

            <div className="max-w-3xl">
                <form onSubmit={handleSubmit} className="glass-card p-8 space-y-8">

                    <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5" />
                            Transaction Details
                        </h3>

                        <div className="form-spacing">
                            <div>
                                <label className="input-label">Contract *</label>
                                <select
                                    name="contract_id"
                                    value={formData.contract_id}
                                    onChange={handleContractChange}
                                    className={`select-premium ${errors.contract_id ? 'border-danger-500' : ''}`}
                                >
                                    <option value="">Select Contract</option>
                                    {activeContracts.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                </select>
                                {errors.contract_id && <p className="input-error">{errors.contract_id}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Payment Date *</label>
                                    <input
                                        type="date"
                                        name="payment_date"
                                        value={formData.payment_date}
                                        onChange={handleChange}
                                        className={`input-premium ${errors.payment_date ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.payment_date && <p className="input-error">{errors.payment_date}</p>}
                                </div>
                                <div>
                                    <label className="input-label">Amount Received *</label>
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        className={`input-premium ${errors.amount ? 'border-danger-500' : ''}`}
                                    />
                                    {errors.amount && <p className="input-error">{errors.amount}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="input-label">Payment Method</label>
                                    <select
                                        name="method"
                                        value={formData.method}
                                        onChange={handleChange}
                                        className="select-premium"
                                    >
                                        <option value="Bank Transfer">Bank Transfer</option>
                                        <option value="Cash">Cash</option>
                                        <option value="Check">Check</option>
                                        <option value="Online">Online</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="input-label">Transaction ID (Optional)</label>
                                    <input
                                        type="text"
                                        name="transaction_id"
                                        value={formData.transaction_id}
                                        onChange={handleChange}
                                        placeholder="e.g., TXN-123456"
                                        className="input-premium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="input-label">Notes</label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    rows={3}
                                    className="textarea-premium"
                                    placeholder="Additional details..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6">
                        <Button type="button" variant="secondary" onClick={() => router.back()} fullWidth>Cancel</Button>
                        <Button type="submit" variant="primary" icon={Save} loading={loading} fullWidth>Record Payment</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

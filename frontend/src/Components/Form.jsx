import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import API_URL from '../configs/ipconfig';
import { enqueueSnackbar } from 'notistack';

const initialFormState = {
    stockName: '',
    stockQuantity: '',
    stockUnit: 'pcs',
};

const Form = () => {
    const navigate = useNavigate();
    const nameInputRef = useRef(null);

    const [formData, setFormData] = useState(initialFormState);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleAddStock = async (event) => {
        event.preventDefault();
        setSubmitting(true);

        const payload = {
            name: formData.stockName.trim(),
            quantity: Number(formData.stockQuantity),
            unit: formData.stockUnit,
        };

        try {
            const response = await fetch(`${API_URL}/stocks/in`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Failed to add stock');
            }

            setFormData((prev) => ({
                ...initialFormState,
                stockUnit: prev.stockUnit,
            }));
            enqueueSnackbar(
                `Added ${payload.quantity} ${payload.unit} of "${payload.name}".`,
                { variant: 'success' }
            );
            nameInputRef.current?.focus();
        } catch (error) {
            enqueueSnackbar(
                error.message || 'Network error while adding stock',
                { variant: 'error' }
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-slate-100/80 flex flex-col items-center justify-center px-4 py-10">
            <div className="w-full max-w-lg">
                {/* Top Bar */}
                <div className="mb-5 flex items-center justify-between flex-col sm:flex-row gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
                            <span className="text-lg">📦</span>
                        </div>
                        <div>
                            <h1 className="md:text-lg text-md font-bold text-slate-900 leading-tight">
                                Stock Inward Entry
                            </h1>
                            <p className="text-xs text-slate-500">
                                Godown Inventory System
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="px-3.5 py-2 rounded-xl bg-green-500 hover:bg-green-600 border border-slate-200 font-medium text-xs shadow-xs transition cursor-pointer shrink-0 sm:w-fit w-full"
                    >
                        ← View Stock Table
                    </button>
                </div>

                {/* Form Card */}
                <section className="w-full bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80">
                    <form onSubmit={handleAddStock} className="space-y-5">
                        <div>
                            <label
                                htmlFor="stockName"
                                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
                            >
                                Stock Item Name
                            </label>
                            <input
                                ref={nameInputRef}
                                id="stockName"
                                name="stockName"
                                value={formData.stockName}
                                onChange={handleChange}
                                required
                                type="text"
                                placeholder="e.g. Steel Bolts, Packaging Tape"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="stockQuantity"
                                className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2"
                            >
                                Quantity
                            </label>
                            <input
                                id="stockQuantity"
                                name="stockQuantity"
                                value={formData.stockQuantity}
                                onChange={handleChange}
                                type="number"
                                required
                                min="1"
                                placeholder="0"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            />
                        </div>

                        <div>
                            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                                Unit
                            </span>
                            <div className="grid grid-cols-4 gap-2.5">
                                {['pcs', 'nos', 'box', 'kg', 'pkts', 'dzn', 'units', 'others'].map((unitOption) => {
                                    const active = formData.stockUnit === unitOption;
                                    return (
                                        <label
                                            key={unitOption}
                                            className={`flex items-center justify-center py-2 px-3 rounded-xl border text-xs font-semibold uppercase tracking-wide cursor-pointer transition select-none ${
                                                active
                                                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
                                                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="stockUnit"
                                                value={unitOption}
                                                checked={active}
                                                onChange={handleChange}
                                                className="sr-only"
                                            />
                                            <span>{unitOption}</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 rounded-xl transition shadow-sm mt-2 cursor-pointer"
                        >
                            {submitting ? 'Saving Stock...' : 'Add Stock'}
                        </button>
                    </form>

                    <p className="text-xs text-center text-slate-400 mt-5">
                        Stays on this screen so you can add multiple items quickly.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Form;
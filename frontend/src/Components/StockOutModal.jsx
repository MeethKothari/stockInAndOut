import { useState } from 'react';
import API_URL from '../configs/ipconfig';
import { enqueueSnackbar } from 'notistack';

const StockOutModal = ({ selectedStock, setSelectedStock, outQty, setOutQty, stocks, setStocks }) => {
    const [submitting, setSubmitting] = useState(false);

    // Handle Stock Out submission
    const handleStockOutSubmit = async(e) => {
        e.preventDefault();
        setSubmitting(true)
        const qtyToRemove = Number(outQty);

        if (!qtyToRemove || qtyToRemove <= 0 || qtyToRemove > selectedStock.quantity) {
            alert('Please enter a valid quantity within available stock.');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/stocks/${selectedStock._id}/out`, {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: qtyToRemove }),
            })
            const data = await response.json();
    
            if (!response.ok) {
                throw new Error(data.message || 'Failed to remove stock')
            }
            
            setStocks((prevStocks) =>
                prevStocks.map((item) =>
                    item._id === selectedStock._id
                        ? { ...item, quantity: item.quantity - qtyToRemove }
                        : item
                )
            );
            setSubmitting(true)
    
            // Show snackbar, Reset and close modal
            enqueueSnackbar(
                `Removed the stock from Inventory`,
                { variant: 'success' })
            setSelectedStock(null);
            setOutQty('');

        } catch (error) {
            // console.log({   type: 'error', text: error.message })
            enqueueSnackbar(
                `Error while removing Stock: ${error.message}`,
                { variant: 'error' })
        }
        finally {
            setSubmitting(false);
            console.log('done')
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100">
                <h2 className="text-xl font-bold text-slate-800">Dispatch / Stock Out</h2>
                <p className="text-sm text-slate-500 mt-1">
                    Removing <span className="font-semibold text-slate-700">{selectedStock.name}</span>
                </p>

                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-100 flex justify-between text-sm">
                    <span className="text-slate-500">Available in Godown:</span>
                    <span className="font-bold text-slate-800">
                        {selectedStock.quantity} {selectedStock.unit}
                    </span>
                </div>

                <form onSubmit={handleStockOutSubmit} className="mt-5 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Quantity to Stock Out ({selectedStock.unit})
                        </label>
                        <input
                            type="number"
                            min="1"
                            max={selectedStock.quantity}
                            required
                            value={outQty}
                            onChange={(e) => setOutQty(e.target.value)}
                            placeholder={`Max ${selectedStock.quantity}`}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setSelectedStock(null)}
                            className="w-1/2 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            disabled={submitting}
                            type="submit"
                            className="w-1/2 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-rose-500 text-white font-semibold text-sm shadow-lg shadow-rose-600/20 transition cursor-pointer disabled:cursor-not-allowed"
                        >
                            {submitting === true ? 'Submitting...' : 'Confirm Out'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default StockOutModal
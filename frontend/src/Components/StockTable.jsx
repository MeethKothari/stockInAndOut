import { useState, useEffect } from 'react';
import API_URL from '../configs/ipconfig';
import StockOutModal from './StockOutModal';
import { useNavigate } from 'react-router-dom';

const StockTable = () => {
    const [stocks, setStocks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    // State for Stock Out Modal
    const [selectedStock, setSelectedStock] = useState(null);
    const [outQty, setOutQty] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStocks = async() => {
            const response = await fetch(`${API_URL}/stocks`);
            const data = await response.json();
            if (data.length > 0){
                setStocks(data);
            }
            else {
                setStocks([]);
            }
        }
        fetchStocks()
    }, [])


    // Filter stocks by name or bill reference
    const filteredStocks = stocks.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.billRef.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper function for transforming date
    function transformDate (utcDate) {
        const date = new Date(utcDate);
        const indianDateOnly =  date.toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata"
        })
        return indianDateOnly;
    }

    return (
        <div className="min-h-screen w-full bg-slate-50 px-4 py-10 sm:px-8">
            <div className="max-w-6xl mx-auto">

                {/* Header & Search Section */}
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                            <span className="text-2xl">📦</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800">Godown Inventory</h1>
                            <p className="text-sm text-slate-500 mt-0.5">
                                Current stock levels & outward dispatch
                            </p>
                        </div>
                    </div>


                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Search item..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-200 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 w-full sm:w-64"
                        />
                    </div>

                    <button
                        onClick={() => navigate('/form')}
                        type="submit" 
                        className="px-2 lg:w-1/2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-800 text-white font-semibold text-sm shadow-lg shadow-rose-600/20 transition cursor-pointer"
                    >
                        Add Stock in the Godown/Warehouse
                    </button>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/80 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <th className="py-4 px-6">Stock Item</th>
                                    <th className="py-4 px-6">Added Date</th>
                                    <th className="py-4 px-6">Available Qty</th>
                                    <th className="py-4 px-6">Status</th>
                                    <th className="py-4 px-6 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {filteredStocks.length > 0 ? (
                                    filteredStocks.map((stock) => {
                                        const isOutOfStock = stock.quantity === 0;
                                        const isLowStock = stock.quantity > 0 && stock.quantity <= 20;

                                        return (
                                            <tr
                                                key={stock.id}
                                                className="hover:bg-slate-50/70 transition-colors"
                                            >
                                                <td className="py-4 px-6 font-medium text-slate-800">
                                                    {stock.name}
                                                </td>
                                                <td className="py-4 px-6 text-slate-500">
                                                    {transformDate(stock.movements[0].createdAt)}
                                                </td>
                                                <td className="py-4 px-6">
                                                    <span className="font-bold text-slate-800">
                                                        {stock.quantity}
                                                    </span>{' '}
                                                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                                        {stock.unit}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6">
                                                    {isOutOfStock ? (
                                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600">
                                                            Out of Stock
                                                        </span>
                                                    ) : isLowStock ? (
                                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-600">
                                                            Low Stock
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                                                            In Stock
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-6 text-right">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedStock(stock);
                                                            setOutQty('');
                                                        }}
                                                        disabled={isOutOfStock}
                                                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${isOutOfStock
                                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                                : 'bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white active:scale-[0.98] cursor-pointer'
                                                            }`}
                                                    >
                                                        Stock Out ↗
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-slate-400">
                                            No matching stock items found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Stock Out Modal */}
            {selectedStock && (
                <StockOutModal 
                    selectedStock={selectedStock} 
                    setSelectedStock={setSelectedStock} 
                    outQty={outQty}
                    setOutQty={setOutQty} 
                    stocks={stocks} 
                    setStocks={setStocks}
                />  
            )}
        </div>
    );
};

export default StockTable;
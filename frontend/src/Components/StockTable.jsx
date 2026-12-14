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
        const fetchStocks = async () => {
            const response = await fetch(`${API_URL}/stocks`);
            const data = await response.json();
            if (data.length > 0) {
                setStocks(data);
            } else {
                setStocks([]);
            }
        };
        fetchStocks();
    }, []);

    // Filter stocks by name
    const filteredStocks = stocks.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Helper function for transforming date
    function transformDate(utcDate) {
        if (!utcDate) return '—';
        const date = new Date(utcDate);
        return date.toLocaleDateString('en-IN', {
            timeZone: 'Asia/Kolkata',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    }

    return (
        <div className="min-h-screen w-full bg-slate-50/80 px-4 py-8 sm:px-8">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* Header & Controls Card */}
                <div className="bg-white p-6 sm:p-7 rounded-2xl shadow-sm border border-slate-200/70 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                    
                    {/* Left: Icon + Title */}
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                            <span className="text-2xl">📦</span>
                        </div>
                        <div>
                            <div className="flex items-center gap-2.5">
                                <h1 className=" text-md sm:text-2xl font-bold text-slate-900 tracking-tight">
                                    Inventory Overview
                                </h1>
                                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                                    {stocks.length} {stocks.length === 1 ? 'item' : 'items'}
                                </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-0.5">
                                Monitor live stock levels and manage outbound dispatches
                            </p>
                        </div>
                    </div>

                    {/* Right: Search + Primary CTA */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <div className="relative">
                            <svg
                                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                                />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search by item name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 w-full sm:w-64"
                            />
                        </div>

                        <button
                            onClick={() => navigate('/form')}
                            type="button"
                            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 active:scale-[0.98] text-white font-semibold text-sm shadow-sm shadow-indigo-600/20 transition cursor-pointer whitespace-nowrap"
                        >
                            <span className="text-base leading-none">+</span>
                            <span>Record Stock In</span>
                        </button>
                    </div>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200/70 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                                    <th className="py-3.5 px-6">Stock Item</th>
                                    <th className="py-3.5 px-6">Added Date</th>
                                    <th className="py-3.5 px-6">Available Qty</th>
                                    <th className="py-3.5 px-6">Status</th>
                                    <th className="py-3.5 px-6 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {filteredStocks.length > 0 ? (
                                    filteredStocks.map((stock) => {
                                        const isOutOfStock = stock.quantity === 0;

                                        return (
                                            <tr
                                                key={stock.id}
                                                className="hover:bg-slate-50/80 transition-colors group"
                                            >
                                                <td className="py-4 px-6 font-semibold text-slate-800 max-w-xs whitespace-normal break-words">
                                                    {stock.name}
                                                </td>
                                                <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                                                    {transformDate(stock.movements?.[0]?.createdAt)}
                                                </td>
                                                <td className="py-4 px-6 whitespace-nowrap tabular-nums">
                                                    <span className="font-bold text-slate-900">
                                                        {stock.quantity}
                                                    </span>{' '}
                                                    <span className="text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md ml-1">
                                                        {stock.unit}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 whitespace-nowrap">
                                                    {isOutOfStock ? (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/15">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                                            Out of Stock
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                            In Stock
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-4 px-6 text-right whitespace-nowrap">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedStock(stock);
                                                            setOutQty('');
                                                        }}
                                                        disabled={isOutOfStock}
                                                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                                                            isOutOfStock
                                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                                : 'bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-600/15 hover:bg-rose-600 hover:text-white active:scale-[0.98] cursor-pointer'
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
                                        <td colSpan="5" className="py-14 px-6 text-center">
                                            <p className="text-sm font-medium text-slate-600">
                                                No matching stock items found
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1">
                                                Try adjusting your search or record a new stock entry.
                                            </p>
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
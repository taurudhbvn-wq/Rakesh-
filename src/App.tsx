/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Printer, ExternalLink, FileText, Download, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [uid, setUid] = useState('');
  const [searchUrl, setSearchUrl] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uid.trim()) return;

    setIsSearching(true);
    // Construct the URL based on user request
    const url = `https://dhbvn.org.in/Rapdrp/BD?UID=${uid.trim()}`;
    setSearchUrl(url);
    
    // Simulate a brief loading state for better UX
    setTimeout(() => {
      setIsSearching(false);
    }, 800);
  };

  const handlePrint = () => {
    if (!searchUrl) return;
    const printWindow = window.open(searchUrl, '_blank');
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  };

  const handleOpenExternal = () => {
    if (searchUrl) {
      window.open(searchUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-slate-900 font-sans selection:bg-emerald-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <FileText size={20} />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">Bill Download</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Info size={14} />
              Enter your UID to fetch bill
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Search Section */}
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Search Bill</h2>
              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label htmlFor="uid" className="block text-sm font-medium text-slate-700 mb-1">
                    Account Number / UID
                  </label>
                  <div className="relative">
                    <input
                      id="uid"
                      type="text"
                      value={uid}
                      onChange={(e) => setUid(e.target.value)}
                      placeholder="e.g. 1234567890"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-none"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={!uid.trim() || isSearching}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  {isSearching ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Search size={18} />
                      Fetch Bill
                    </>
                  )}
                </button>
              </form>
            </section>

            {searchUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4"
              >
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Actions</h2>
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-3 w-full p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-700 font-medium"
                  >
                    <Printer size={18} className="text-emerald-600" />
                    Print Bill
                  </button>
                  <button
                    onClick={handleOpenExternal}
                    className="flex items-center gap-3 w-full p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-slate-700 font-medium"
                  >
                    <ExternalLink size={18} className="text-emerald-600" />
                    Open External
                  </button>
                  <a
                    href={searchUrl}
                    download
                    className="flex items-center gap-3 w-full p-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors font-medium"
                  >
                    <Download size={18} />
                    Download PDF
                  </a>
                </div>
              </motion.div>
            )}

            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-emerald-900 font-semibold mb-2 flex items-center gap-2">
                <Info size={18} />
                Helpful Tip
              </h3>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Your UID is usually found on the top right corner of your physical bill. 
                Ensure you enter all digits correctly for a successful search.
              </p>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-[calc(100vh-12rem)] min-h-[500px] flex flex-col">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <FileText size={18} className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">PDF Preview</span>
                </div>
                {searchUrl && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 bg-emerald-100 px-2 py-1 rounded">Live View</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 relative bg-slate-100 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {!searchUrl ? (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center p-8 max-w-sm"
                    >
                      <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={32} className="text-slate-400" />
                      </div>
                      <h3 className="text-slate-600 font-medium mb-2">No Bill Selected</h3>
                      <p className="text-sm text-slate-400">
                        Enter your UID in the search panel to preview your bill here.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full h-full flex flex-col"
                    >
                      {/* Note: Iframe might be blocked by some sites. Providing a clear fallback. */}
                      <iframe
                        src={searchUrl}
                        className="w-full h-full border-none"
                        title="Bill Preview"
                      />
                      
                      {/* Overlay message in case iframe is blocked or loading */}
                      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center bg-slate-100/50 backdrop-blur-[1px] opacity-0 hover:opacity-100 transition-opacity">
                        <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 text-center max-w-xs pointer-events-auto">
                          <AlertCircle size={32} className="text-amber-500 mx-auto mb-4" />
                          <h4 className="font-semibold text-slate-900 mb-2">Preview Issues?</h4>
                          <p className="text-sm text-slate-500 mb-4">
                            If the bill doesn't appear above, it might be due to security restrictions.
                          </p>
                          <button
                            onClick={handleOpenExternal}
                            className="w-full bg-slate-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                          >
                            Open in New Tab
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 py-8 border-t border-slate-200 mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs uppercase tracking-widest font-semibold">
          <p>© 2024 Bill Download Utility</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#ffffff] p-6 font-sans flex justify-center items-center">
      <div className="w-full max-w-[1024px] h-[768px] grid grid-cols-4 grid-rows-6 gap-4">
        
        {/* Brand */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-1">
          <div className="text-[18px] font-extrabold flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00a2ff]"></div>
            TradeInsight
          </div>
          <div className="text-[14px] text-[#888888]">v1.2.0-stable</div>
        </div>

        {/* Hero Stats */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-2 row-span-2">
          <div>
            <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Total Cumulative Profit</div>
            <div className="text-[56px] text-[#00ff88] mt-2.5 font-bold leading-none">+$12,842.50</div>
            <div className="text-[14px] text-[#00ff88] mt-1">▲ 14.2% from last session</div>
          </div>
          <div className="h-[60px] flex items-end gap-1 mt-[15px]">
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[40%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[60%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[45%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[80%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[70%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[90%]"></div>
            <div className="flex-1 bg-[#00ff88] opacity-30 rounded-t-sm h-[100%]"></div>
          </div>
        </div>

        {/* Win Rate */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-1">
          <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Win Rate</div>
          <div className="text-[28px] font-bold tracking-[-0.02em]">68.4%</div>
        </div>

        {/* Max Drawdown */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-1">
          <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Max Drawdown</div>
          <div className="text-[28px] font-bold tracking-[-0.02em] text-[#ff4466]">4.2%</div>
        </div>

        {/* Account Status */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-2">
          <div>
            <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Account Status</div>
            <div className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/20">CONNECTED</div>
          </div>
          <div>
            <div className="text-[14px] text-[#888888]">Broker: Deriv API</div>
            <div className="text-[14px] text-[#888888]">ID: cr-99420-x</div>
          </div>
          <button className="bg-[#ffffff] text-[#050505] border-none py-2.5 px-4 rounded-lg text-[13px] font-semibold cursor-pointer text-center w-full mt-2">Sync Now</button>
        </div>

        {/* Recent Trades */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col col-span-2 row-span-4">
          <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-4 font-semibold">Recent Trades History</div>
          <div className="overflow-hidden flex flex-col">
            <div className="flex justify-between items-center py-3 border-b border-[#222222]">
              <span className="font-semibold text-[14px]">BTCUSD</span>
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5">BUY</span>
              <span className="text-[#00ff88] font-mono">+$420.00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#222222]">
              <span className="font-semibold text-[14px]">ETHUSD</span>
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5">SELL</span>
              <span className="text-[#ff4466] font-mono">-$112.40</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#222222]">
              <span className="font-semibold text-[14px]">XAUUSD</span>
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5">BUY</span>
              <span className="text-[#00ff88] font-mono">+$890.15</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-[#222222]">
              <span className="font-semibold text-[14px]">NAS100</span>
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5">BUY</span>
              <span className="text-[#00ff88] font-mono">+$1,204.00</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="font-semibold text-[14px]">EURUSD</span>
              <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/5">SELL</span>
              <span className="text-[#ff4466] font-mono">-$45.00</span>
            </div>
          </div>
        </div>

        {/* API Config */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-2">
          <div>
            <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">API Security</div>
            <div className="text-[14px] text-[#888888]">Tokens are AES-256 encrypted at rest.</div>
          </div>
          <div className="mt-2.5">
            <div className="text-[14px] text-[#888888]">Last rotation: 2 days ago</div>
          </div>
        </div>

        {/* Sync Logs */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-2 row-span-3">
          <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Backend System Logs</div>
          <div className="overflow-hidden flex flex-col gap-1.5">
            <div className="font-mono text-[12px] text-[#66ccff]">[INFO] 14:20:01 - POST /api/trades/sync triggered</div>
            <div className="font-mono text-[12px] text-[#66ccff]">[INFO] 14:20:03 - Fetched 14 new records from Deriv</div>
            <div className="font-mono text-[12px] text-[#66ccff]">[DEBUG] 14:20:03 - Normalizing data structure</div>
            <div className="font-mono text-[12px] text-[#66ccff]">[INFO] 14:20:04 - Successfully stored 12 unique trades</div>
            <div className="font-mono text-[12px] text-[#66ff99]">[SUCCESS] 200 OK - Sync complete</div>
          </div>
        </div>

        {/* Mini Stats */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 flex flex-col justify-between col-span-1 row-span-1">
          <div className="text-[11px] uppercase tracking-[0.1em] text-[#888888] mb-2 font-semibold">Total Trades</div>
          <div className="text-[28px] font-bold tracking-[-0.02em]">1,402</div>
        </div>

      </div>
    </div>
  );
}

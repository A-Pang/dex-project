import SwapInterface from '@/components/swap/SwapInterface';
import { NetworkChecker } from '@/components/NetworkChecker';
import { WalletGuide } from '@/components/WalletGuide';

export default function Home() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
            <div className="pointer-events-none absolute inset-0">
                <div className="mn-grid absolute inset-0 opacity-[0.22]" />
                <div className="mn-noise absolute inset-0 opacity-[0.08] mix-blend-overlay" />
                <div className="mn-scanline absolute inset-0 opacity-[0.18]" />
                <div className="mn-vignette absolute inset-0 opacity-[0.85]" />

                <div className="mn-blob-a absolute -left-48 top-4 h-80 w-80 rounded-full bg-emerald-500/22 blur-3xl" />
                <div className="mn-blob-b absolute -right-44 bottom-6 h-96 w-96 rounded-full bg-cyan-500/18 blur-3xl" />
                <div className="mn-blob-c absolute left-[42%] top-[18%] h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />

                <div className="mn-glowline absolute inset-x-10 top-40 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
            </div>

            <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 px-4 py-16 lg:flex-row">
                <section className="mn-appear-1 flex-1 space-y-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium tracking-wide text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.3)] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live on Sepolia · MetaNodeSwap
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                            A focused console
                            <span className="mn-gradient-pan block bg-gradient-to-r from-emerald-200 via-cyan-200 to-emerald-100 bg-clip-text text-transparent">for precise token swaps</span>
                        </h1>
                        <p className="max-w-xl text-sm leading-relaxed text-slate-300/80 sm:text-base">Operate MetaNodeSwap like a trading desk. Clear hierarchy, zero noise, and a layout designed for learning how real DEX flows work while staying on a safe Sepolia testnet.</p>
                    </div>

                    <div className="grid gap-4 text-xs text-slate-300/90 sm:grid-cols-3">
                        <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 shadow-lg shadow-emerald-500/10">
                            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Network</div>
                            <div className="mt-1 text-sm font-medium">Sepolia Testnet</div>
                            <div className="mt-1 text-[11px] text-emerald-300/80">Gas + failures are real</div>
                        </div>
                        <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 shadow-lg shadow-cyan-500/10">
                            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Flow</div>
                            <div className="mt-1 text-sm font-medium">Approve → Quote → Swap</div>
                            <div className="mt-1 text-[11px] text-slate-300/80">Mirrors production DEX UX</div>
                        </div>
                        <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 shadow-lg shadow-emerald-500/10">
                            <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400">For builders</div>
                            <div className="mt-1 text-sm font-medium">Frontend × Contract</div>
                            <div className="mt-1 text-[11px] text-slate-300/80">Trace every on-chain step</div>
                        </div>
                    </div>
                </section>

                <section className="mn-appear-2 flex-1">
                    <div className="relative mx-auto max-w-md">
                        <div className="mn-cardglow absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-emerald-400/40 via-cyan-400/20 to-emerald-500/40 opacity-80 blur-xl" />
                        <div className="relative rounded-3xl border border-emerald-300/40 bg-slate-950/80 px-4 py-4 shadow-[0_18px_55px_rgba(15,23,42,0.9)] backdrop-blur-xl sm:px-6 sm:py-5">
                            <div className="mb-3 flex items-center justify-between text-xs text-slate-300/90">
                                <div className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/80 px-2.5 py-1">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                    <span className="font-medium tracking-wide">Swap Console</span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                                    <span className="h-1 w-1 rounded-full bg-emerald-400/80" />
                                    Wallet required
                                </div>
                            </div>

                            <NetworkChecker>
                                <SwapInterface />
                            </NetworkChecker>

                            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400/90">
                                <span>Connect your wallet to simulate real swaps.</span>
                                <span className="rounded-full border border-slate-800/80 bg-slate-900/80 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-emerald-300/90">Testnet only</span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <section className="relative z-10 border-t border-slate-800/80 bg-slate-950/90">
                <div className="mx-auto max-w-5xl px-4 py-10">
                    <WalletGuide />
                </div>
            </section>
        </div>
    );
}

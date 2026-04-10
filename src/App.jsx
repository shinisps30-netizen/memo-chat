import React from "react";
import ChatPage from "./pages/ChatPage.jsx";
import "./App.css";

const CONTRACT_LINK = "https://stellar.expert/explorer/testnet/contract/CBN7CW4XAP4IU3ODAFOFRJHM3SZ4BJI4TQMDNMUR6IBVQA24JZOHPT3Y";
const CONTRACT_ID = "CBN7CW4XAP4IU3ODAFOFRJHM3SZ4BJI4TQMDNMUR6IBVQA24JZOHPT3Y";

const shortenContract = (id) => `${id.slice(0, 7)}...${id.slice(-7)}`;

export default function App() {
    const pathname = window.location.pathname;
    if (pathname === "/chat" || pathname.startsWith("/chat/")) {
        return <ChatPage />;
    }

    return (
        <main className="landing-page">
            <header className="landing-header">
                <div className="landing-brand">
                    <span className="brand-name">Stellar Mentor</span>
                </div>
                <div className="landing-actions">
                    <a className="nav-pill" href={CONTRACT_LINK} target="_blank" rel="noreferrer">Live on Stellar Testnet</a>
                    <a className="hero-button" href="/chat">Open App</a>
                </div>
            </header>

            <section className="hero hero-landing">
                <span className="hero-eyebrow">Professional on-chain mentorship platform</span>
                <h1>Build Skills With Transparent, Tamper-Proof Mentor Workflows</h1>
                <p className="subtitle">Register mentors, request sessions, complete milestones, and rate outcomes through Soroban smart contracts with wallet-authenticated actions.</p>

                <div className="hero-actions">
                    <a className="hero-button" href="/chat">Launch App</a>
                    <a className="hero-button secondary" href={CONTRACT_LINK} target="_blank" rel="noreferrer">View Contract</a>
                </div>

                <div className="hero-stats">
                    <div className="hero-stat">
                        <strong>100%</strong>
                        <span>On-chain records</span>
                    </div>
                    <div className="hero-stat">
                        <strong>Secure</strong>
                        <span>Wallet authorization</span>
                    </div>
                    <div className="hero-stat">
                        <strong>Soroban</strong>
                        <span>Smart contract engine</span>
                    </div>
                    <div className="hero-stat">
                        <strong>{shortenContract(CONTRACT_ID)}</strong>
                        <span>Deployed contract</span>
                    </div>
                </div>
            </section>

            <section className="feature-panel">
                <div className="feature-copy">
                    <h2>Professional presentation meets live Stellar tooling</h2>
                    <p>Keep the product pitch crisp with a polished brand experience, while the real on-chain chat app stays available behind `/chat`.</p>
                    <ul>
                        <li>Dark, premium launch page with brand-focused messaging</li>
                        <li>Easy access to the live Soroban chat interface</li>
                        <li>Contract transparency via Stellar Expert</li>
                    </ul>
                </div>
                <div className="feature-highlights">
                    <div className="feature-card">
                        <h3>Rapid prototyping</h3>
                        <p>Ship a compelling landing page without sacrificing the underlying app flow.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Clear product hierarchy</h3>
                        <p>Guide users from introduction to action with a focused, elegant homepage.</p>
                    </div>
                    <div className="feature-card">
                        <h3>Testnet ready</h3>
                        <p>One-click contract visibility and a live app ready for your demo.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}

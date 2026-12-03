"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { useEffect, useState } from "react"
import "@/styles/lockedin.css"

type ScreenItem = {
    id: string
    num: string
    label: string
    title: string
    desc: string
    img: string
    category: "onboarding" | "focus" | "gamification" | "community"
}

const KEY_SCREENS: ScreenItem[] = [
    {
        id: "onboarding-industry",
        num: "01 · Onboarding",
        label: "Onboarding",
        title: "Industry-First Personalisation",
        desc: "Capturing industry upfront (Tech, Marketing, Literature, Fashion, Art, Sport) enables smarter accountability partner matching from the very first session.",
        img: "/images/lockedin/onboarding-industry.png",
        category: "onboarding",
    },
    {
        id: "onboarding-avatar",
        num: "02 · Identity Setup",
        label: "Onboarding",
        title: "Expressive Avatar & Focus Mode",
        desc: "Users customize how accountability partners see them during camera-off sessions and choose their default Focus Level (PluggedIn vs. Unplugged).",
        img: "/images/lockedin/onboarding-avatar.png",
        category: "onboarding",
    },
    {
        id: "home-dashboard",
        num: "03 · Home Dashboard",
        label: "Core Focus",
        title: "Streaks & One-Tap Lock In",
        desc: "Daily Challenge lock streaks, quick Partner/Solo session cards, upcoming sprints, and a center green Lock CTA keep momentum one tap away.",
        img: "/images/lockedin/home-dashboard.png",
        category: "focus",
    },
    {
        id: "sessions-instant",
        num: "04 · Instant Session",
        label: "Core Focus",
        title: "Smart Defaults, Zero Friction",
        desc: "25 min, 45 min, 1 hr, and custom duration tiles eliminate decision fatigue so users enter a focus block in under 3 seconds.",
        img: "/images/lockedin/sessions-instant.png",
        category: "focus",
    },
    {
        id: "sessions-properties",
        num: "05 · Session Config",
        label: "Core Focus",
        title: "Structured Cadence & Breaks",
        desc: "Clean bottom-sheet controls let users set session counts and break intervals (e.g., 15 mins) without leaving their flow.",
        img: "/images/lockedin/sessions-properties.png",
        category: "focus",
    },
    {
        id: "war-room-group",
        num: "06 · The War Room (Group)",
        label: "Core Focus",
        title: "Presence Without Pressure",
        desc: "Live multi-partner focus grid with subtle audio waveforms, Creator badges, and mute states so you feel supported without being distracted.",
        img: "/images/lockedin/war-room-group.png",
        category: "focus",
    },
    {
        id: "war-room-solo",
        num: "07 · Solo Focus View",
        label: "Core Focus",
        title: "Deep Work & Camera Accountability",
        desc: "Full-bleed partner/solo video focus view with ambient music toggle, minimal controls, and scroll-to-browse accountability partners.",
        img: "/images/lockedin/war-room-solo.png",
        category: "focus",
    },
    {
        id: "in-session-chat",
        num: "08 · In-Session Chat",
        label: "Core Focus",
        title: "Low-Friction Async Check-Ins",
        desc: "A slide-up In-Session Message sheet with quick status presets ('I'm Active') lets partners coordinate silently without breaking audio focus.",
        img: "/images/lockedin/in-session-chat.png",
        category: "focus",
    },
    {
        id: "war-room-break",
        num: "09 · Break Timer",
        label: "Core Focus",
        title: "Guided Recovery & Re-Entry",
        desc: "A dedicated Break Time countdown with hourglass visual and clear Leave/Resume actions prevents breaks from turning into lost afternoons.",
        img: "/images/lockedin/war-room-break.png",
        category: "focus",
    },
    {
        id: "session-reward",
        num: "10 · Variable Reward",
        label: "Gamification",
        title: "Post-Session Reinforcement",
        desc: "Gamification collapses during focus and resurfaces at completion with celebratory points and a Goal Gradient nudge toward 2× Alpha Zone multipliers.",
        img: "/images/lockedin/session-reward.png",
        category: "gamification",
    },
    {
        id: "leaderboard",
        num: "11 · Leaderboard",
        label: "Gamification",
        title: "Competition Meets Context",
        desc: "Global Rank podium with country flags, live rank deltas (+4, -1, +3), and your own rank pinned at the bottom to sustain goal-gradient motivation.",
        img: "/images/lockedin/leaderboard.png",
        category: "gamification",
    },
    {
        id: "badges",
        num: "12 · Badges & Milestones",
        label: "Gamification",
        title: "Progressive Mastery System",
        desc: "Tiered hexagonal and shield badges (Starter, Innovator, Streak Master) celebrate consistency while silhouetted locked slots invite exploration.",
        img: "/images/lockedin/badges.png",
        category: "gamification",
    },
    {
        id: "notifications",
        num: "13 · Smart Notifications",
        label: "Gamification",
        title: "Empathetic Retention Loops",
        desc: "Weekly Reviews, 'Strong comeback' nudges, milestone alerts, and swipe-to-delete management keep re-engagement supportive rather than guilt-inducing.",
        img: "/images/lockedin/notifications.png",
        category: "gamification",
    },
    {
        id: "explore-sessions",
        num: "14 · Explore",
        label: "Community",
        title: "Live Community Discovery",
        desc: "Searchable live and upcoming sessions with industry tags, active locker counts, and 1-tap Join or Copy Link sharing.",
        img: "/images/lockedin/explore-sessions.png",
        category: "community",
    },
    {
        id: "profile",
        num: "15 · Profile & Utilities",
        label: "Community",
        title: "Visible Mastery & Streak Pride",
        desc: "Points, country rank, 10-day streak counter, badge shelf, and direct access to Wallet, History, and Notifications in one clean hub.",
        img: "/images/lockedin/profile.png",
        category: "community",
    },
    {
        id: "merch-store",
        num: "16 · Merch Store",
        label: "Community",
        title: "Real-World Rewards Economy",
        desc: "An in-app Merch Store bridges digital focus points with tangible brand identity, rewarding top Lockers with exclusive LockedIN gear.",
        img: "/images/lockedin/merch-store.png",
        category: "community",
    },
]

export default function LockedInCaseStudy() {
    const [screenFilter, setScreenFilter] = useState<"all" | ScreenItem["category"]>("all")
    const [lightboxScreen, setLightboxScreen] = useState<{ img: string; title: string; desc: string } | null>(null)

    useEffect(() => {
        const reveals = document.querySelectorAll('.reveal')
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('visible')
                    }, 60)
                    observer.unobserve(entry.target)
                }
            })
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })

        reveals.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [screenFilter])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setLightboxScreen(null)
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [])

    const visibleScreens = screenFilter === "all"
        ? KEY_SCREENS
        : KEY_SCREENS.filter(s => s.category === screenFilter)

    return (
        <div className="lockedin-page">
            <Header />

            {/* HERO */}
            <section className="hero">
                <div className="container">
                    <div className="hero-tag reveal">
                        UI/UX Case Study
                    </div>
                    <h1 className="reveal">
                        LockedIn: <span>Focus,</span><br/>Together.
                    </h1>
                    <p className="hero-sub reveal">
                        Transforming solitary productivity into a social, gamified experience built on accountability, streaks, and shared momentum.
                    </p>
                    <div className="hero-meta reveal">
                        <div className="meta-pill">
                            <span className="label">Role</span>
                            Lead Product Designer
                        </div>
                        <div className="meta-pill">
                            <span className="label">Timeline</span>
                            4-Week Sprint
                        </div>
                        <div className="meta-pill">
                            <span className="label">Platform</span>
                            Mobile App
                        </div>
                        <div className="meta-pill">
                            <span className="label">Tools</span>
                            Figma · Maze · Notion
                        </div>
                    </div>

                    {/* Real App Showcase Strip */}
                    <div className="hero-visual reveal">
                        <div className="real-hero-showcase">
                            <button
                                type="button"
                                className="real-hero-phone"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/home-dashboard.png",
                                    title: "Home Dashboard",
                                    desc: "Daily lock streaks, Partner & Solo session cards, and one-tap Lock In CTA."
                                })}
                            >
                                <div className="real-hero-phone-bezel">
                                    <img src="/images/lockedin/home-dashboard.png" alt="LockedIn Home Dashboard Screen" />
                                </div>
                                <span className="real-hero-caption">01 · Home &amp; Streaks</span>
                            </button>

                            <button
                                type="button"
                                className="real-hero-phone featured"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/war-room-group.png",
                                    title: "The War Room",
                                    desc: "Live multi-partner focus session with audio waveforms, Creator badge, and distraction-free controls."
                                })}
                            >
                                <div className="real-hero-phone-bezel">
                                    <img src="/images/lockedin/war-room-group.png" alt="LockedIn War Room Group Focus Screen" />
                                </div>
                                <span className="real-hero-caption">02 · The War Room</span>
                            </button>

                            <button
                                type="button"
                                className="real-hero-phone"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/leaderboard.png",
                                    title: "Global Leaderboard",
                                    desc: "Top-3 podium, country flags, live rank deltas, and pinned personal rank."
                                })}
                            >
                                <div className="real-hero-phone-bezel">
                                    <img src="/images/lockedin/leaderboard.png" alt="LockedIn Global Leaderboard Screen" />
                                </div>
                                <span className="real-hero-caption">03 · Leaderboard</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTEXT */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">The Context</span>
                        <div className="context-grid">
                            <div className="context-body">
                                <h2>Solitary focus is a broken experience.</h2>
                                <p>Remote professionals and students are drowning in productivity tools that don&apos;t actually help them stay focused. Pomodoro timers sit ignored and task lists grow stale. The core issue isn&apos;t the method; it&apos;s that working alone removes the social accountability that makes us show up.</p>
                                <p>LockedIn was designed from the ground up to solve this by transforming focus from a solitary struggle into a shared, gamified experience where accountability, community, and rewards keep you locked in, session after session.</p>
                            </div>
                            <div className="context-aside">
                                <div className="detail-row">
                                    <div className="detail-label">Role</div>
                                    <div className="detail-value">Lead Product Designer</div>
                                </div>
                                <div className="detail-row">
                                    <div className="detail-label">Timeline</div>
                                    <div className="detail-value">4-Week Sprint</div>
                                </div>
                                <div className="detail-row">
                                    <div className="detail-label">Team</div>
                                    <div className="detail-value">6 people (PM, 2 Devs, Backend, Data)</div>
                                </div>
                                <div className="detail-row">
                                    <div className="detail-label">Platform</div>
                                    <div className="detail-value">Mobile + Web (Landing Page)</div>
                                </div>
                                <div className="detail-row">
                                    <div className="detail-label">Tools</div>
                                    <div className="detail-value">Figma · Notion · Maze · Jira</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROBLEM */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">The Problem</span>
                        <h2>Why productivity tools keep failing people.</h2>
                        <p>25 interviews with remote workers and students surfaced a consistent pattern: the tools exist, but the drive to use them doesn&apos;t.</p>
                    </div>

                    <div className="stat-row reveal">
                        <div className="stat-block">
                            <div className="stat-num"><span>92%</span></div>
                            <div className="stat-desc">reported procrastination despite having productivity tools</div>
                        </div>
                        <div className="stat-block">
                            <div className="stat-num"><span>78%</span></div>
                            <div className="stat-desc">felt isolated in their work, missing office accountability</div>
                        </div>
                        <div className="stat-block">
                            <div className="stat-num"><span>65%</span></div>
                            <div className="stat-desc">tried Pomodoro but abandoned it due to lack of engagement</div>
                        </div>
                    </div>

                    <div className="problem-grid reveal">
                        <div className="problem-card">
                            <div className="problem-icon">😶‍🌫️</div>
                            <h3>Isolation Kills Momentum</h3>
                            <p>Working alone removes social pressure that keeps people showing up. No one to notice when you stop.</p>
                        </div>
                        <div className="problem-card">
                            <div className="problem-icon">🎮</div>
                            <h3>No Feedback Loop</h3>
                            <p>Existing tools don&apos;t reward effort. Completing a session feels the same as abandoning it because nothing changes.</p>
                        </div>
                        <div className="problem-card">
                            <div className="problem-icon">😔</div>
                            <h3>Productivity Guilt</h3>
                            <p>Users beat themselves up when they fail to focus, creating a shame spiral that makes them avoid tools entirely.</p>
                        </div>
                        <div className="problem-card">
                            <div className="problem-icon">🧩</div>
                            <h3>One-Size-Fits-All</h3>
                            <p>Generic sessions ignore context. A student cramming for exams needs a different environment than a developer in deep work.</p>
                        </div>
                    </div>

                    <div className="philosophy-block reveal">
                        <blockquote>"How might we transform solitary productivity into a social, engaging experience that leverages accountability and gamification to sustain focus?"</blockquote>
                        <div className="philosophy-ratio">
                            <span className="ratio-label">Design tone:</span>
                            <div className="ratio-bar">
                                <div className="ratio-serious"></div>
                                <div className="ratio-playful"></div>
                            </div>
                            <span className="ratio-label">75% serious / 25% playful</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Design Process</span>
                        <h2>Four weeks. Zero shortcuts.</h2>
                        <p>A tight sprint with clear phase gates, with each week building on the last and pressure-testing assumptions with real users before advancing.</p>
                    </div>

                    <div className="phases reveal">
                        <div className="phase">
                            <div className="phase-num">Phase 01</div>
                            <div className="phase-week">Week 1</div>
                            <h3>Discovery & Definition</h3>
                            <p>25 user interviews, competitive analysis of 12 apps, journey mapping for 3 personas, and a full-day design sprint with stakeholders.</p>
                        </div>
                        <div className="phase">
                            <div className="phase-num">Phase 02</div>
                            <div className="phase-week">Week 2</div>
                            <h3>Ideation & Prototyping</h3>
                            <p>50+ sketched concepts, low-fidelity wireframes across core flows, and a first-round usability test. The "War Room" metaphor emerged here.</p>
                        </div>
                        <div className="phase">
                            <div className="phase-num">Phase 03</div>
                            <div className="phase-week">Week 3</div>
                            <h3>Visual Design & Testing</h3>
                            <p>Full design system, mascot creation (Locke & Keyra), high-fidelity screens, and A/B testing gamification elements with 15 users.</p>
                        </div>
                        <div className="phase">
                            <div className="phase-num">Phase 04</div>
                            <div className="phase-week">Week 4</div>
                            <h3>Handoff & Iteration</h3>
                            <p>Component documentation, developer handoff with interactive specs, design QA, and post-launch analytics setup.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* KEY SCREENS */}
            <section>
                <div className="container-wide">
                    <div className="container">
                        <div className="reveal">
                            <span className="section-tag">Key Screens · Real App UI</span>
                            <h2>Every screen is a behavioural decision.</h2>
                            <p>Explore the actual high-fidelity iOS screens designed in Figma. Click any screen to inspect it at full resolution.</p>

                            <div className="screen-filter-bar" role="tablist" aria-label="Filter screens by user flow">
                                {[
                                    { key: "all", label: "All 16 Screens" },
                                    { key: "onboarding", label: "Onboarding" },
                                    { key: "focus", label: "Core Focus" },
                                    { key: "gamification", label: "Gamification & Retention" },
                                    { key: "community", label: "Community & Merch" },
                                ].map((tab) => (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        role="tab"
                                        aria-selected={screenFilter === tab.key}
                                        className={`screen-filter-btn ${screenFilter === tab.key ? "active" : ""}`}
                                        onClick={() => setScreenFilter(tab.key as "all" | ScreenItem["category"])}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="screen-grid reveal">
                        {visibleScreens.map((screen) => (
                            <div key={screen.id} className="screen-item">
                                <button
                                    type="button"
                                    className="real-screen-preview"
                                    onClick={() => setLightboxScreen({
                                        img: screen.img,
                                        title: screen.title,
                                        desc: screen.desc,
                                    })}
                                    aria-label={`Inspect ${screen.title} screen full size`}
                                >
                                    <div className="real-screen-bezel">
                                        <img src={screen.img} alt={`LockedIn: ${screen.title}`} loading="lazy" />
                                    </div>
                                    <span className="real-screen-zoom-hint">Zoom ↗</span>
                                </button>
                                <div className="screen-info">
                                    <div className="screen-num">{screen.num}</div>
                                    <h3>{screen.title}</h3>
                                    <p>{screen.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GAMIFICATION */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Gamification Architecture</span>
                        <h2>Psychology, not gimmicks.</h2>
                        <p>Every gamification decision maps to a specific psychological principle. The goal was motivation that sustains over time, not cheap dopamine hits that burn out.</p>
                    </div>

                    <div className="gami-grid reveal">
                        <div className="gami-card">
                            <div className="gami-number">01</div>
                            <h3>Variable Rewards</h3>
                            <p>Unpredictable badge unlocks keep users returning. Knowing a reward might come is more motivating than knowing it will.</p>
                        </div>
                        <div className="gami-card">
                            <div className="gami-number">02</div>
                            <h3>Loss Aversion</h3>
                            <p>Streak protection mechanics make users feel what they&apos;d lose, not just what they&apos;d gain. Losing a 7-day streak hurts more than gaining it felt good.</p>
                        </div>
                        <div className="gami-card">
                            <div className="gami-number">03</div>
                            <h3>Social Proof</h3>
                            <p>Live session counts and real-time leaderboards make the community visible. Seeing 1,000 active lockers creates natural pull rather than push.</p>
                        </div>
                        <div className="gami-card">
                            <div className="gami-number">04</div>
                            <h3>Endowed Progress</h3>
                            <p>Progress bars that start partially filled make users feel closer to the goal. They&apos;re more likely to complete what feels already begun.</p>
                        </div>
                        <div className="gami-card">
                            <div className="gami-number">05</div>
                            <h3>Goal Gradient</h3>
                            <p>Points toward visible milestones accelerate effort as users approach them. The closer to reward, the harder people push.</p>
                        </div>
                        <div className="gami-card">
                            <div className="gami-number">06</div>
                            <h3>Focus Mode Toggle</h3>
                            <p>Too many notifications undermined focus. A clean Focus Mode that hides gamification during sessions was the key fix from testing.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* MONETIZATION & CREATOR ECONOMY */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Monetization &amp; Creator Economy</span>
                        <h2>Designing a sustainable business model into the UX.</h2>
                        <p>Great consumer products don&apos;t bolt monetization on as an afterthought. We designed a two-sided value engine: a frictionless <strong>LockedIn Plus+</strong> subscription for power users and a <strong>Creator Wallet</strong> so mentors and study hosts can monetize paid focus rooms.</p>
                    </div>

                    <div className="eco-grid reveal">
                        <div className="eco-card">
                            <button
                                type="button"
                                className="real-screen-preview"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/session-options.png",
                                    title: "Tiered Session Creation Sheet",
                                    desc: "Contextual upsell inside the natural session creation flow: Instant Session, Schedule Session, and Premium Paid Session (LockedIn Plus+)."
                                })}
                            >
                                <div className="real-screen-bezel">
                                    <img src="/images/lockedin/session-options.png" alt="LockedIn Session Creation Options" loading="lazy" />
                                </div>
                                <span className="real-screen-zoom-hint">Zoom ↗</span>
                            </button>
                            <div className="eco-body">
                                <span className="eco-pill">Contextual Upsell</span>
                                <h3>Natural Upgrade Trigger</h3>
                                <p>Instead of disruptive popups, Premium Session hosting appears right alongside Instant and Scheduled sessions with a clear &ldquo;Most Popular&rdquo; value cue.</p>
                            </div>
                        </div>

                        <div className="eco-card">
                            <button
                                type="button"
                                className="real-screen-preview"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/subscription.png",
                                    title: "LockedIn Plus+ Paywall",
                                    desc: "High-contrast green paywall highlighting a risk-free 14-day trial, $10/month pricing, and 4 core unlocked capabilities."
                                })}
                            >
                                <div className="real-screen-bezel">
                                    <img src="/images/lockedin/subscription.png" alt="LockedIn Plus+ Subscription Screen" loading="lazy" />
                                </div>
                                <span className="real-screen-zoom-hint">Zoom ↗</span>
                            </button>
                            <div className="eco-body">
                                <span className="eco-pill">SaaS Conversion</span>
                                <h3>LockedIn Plus+ ($10/mo)</h3>
                                <p>A risk-free 14-day trial lowers commitment anxiety while a 2×2 benefit grid communicates exact unlocks: advanced scheduling, custom durations, and monetization.</p>
                            </div>
                        </div>

                        <div className="eco-card">
                            <button
                                type="button"
                                className="real-screen-preview"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/wallet.png",
                                    title: "Creator Wallet & Payout Ledger",
                                    desc: "Transparent balance display, one-tap Withdraw & Add Bank actions, and timestamped Earning History for paid session hosts."
                                })}
                            >
                                <div className="real-screen-bezel">
                                    <img src="/images/lockedin/wallet.png" alt="LockedIn Creator Wallet Screen" loading="lazy" />
                                </div>
                                <span className="real-screen-zoom-hint">Zoom ↗</span>
                            </button>
                            <div className="eco-body">
                                <span className="eco-pill">Creator Retention</span>
                                <h3>Integrated Creator Wallet</h3>
                                <p>Hosts running paid accountability sprints can track available earnings, connect bank accounts, and withdraw directly inside the app with full payout history.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WEB LANDING PAGE & ACQUISITION */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Web Landing Page &amp; Acquisition</span>
                        <h2>Turning visitors into 5,000+ waitlist Lockers.</h2>
                        <p>To validate demand ahead of mobile launch, we designed a conversion-focused marketing landing page (&ldquo;Like Minds. One Mission.&rdquo;) pairing live product UI with warm, illustrated accountability cards and direct iOS/Android download CTAs.</p>
                    </div>

                    <div
                        className="web-showcase-frame reveal"
                        role="button"
                        tabIndex={0}
                        onClick={() => setLightboxScreen({
                            img: "/images/lockedin/preview.png",
                            title: "LockedIN: Web Landing Page Hero",
                            desc: "Marketing site designed to communicate shared accountability in under 3 seconds and drive App Store, Google Play, and waitlist signups."
                        })}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault()
                                setLightboxScreen({
                                    img: "/images/lockedin/preview.png",
                                    title: "LockedIN: Web Landing Page Hero",
                                    desc: "Marketing site designed to communicate shared accountability in under 3 seconds and drive App Store, Google Play, and waitlist signups."
                                })
                            }
                        }}
                    >
                        <div className="web-showcase-bar">
                            <div className="web-showcase-dots">
                                <span className="dot dot-r"></span>
                                <span className="dot dot-y"></span>
                                <span className="dot dot-g"></span>
                            </div>
                            <span className="web-showcase-url">lockedin.app</span>
                            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "rgba(247,247,245,0.45)" }}>Click to zoom ↗</span>
                        </div>
                        <img
                            src="/images/lockedin/preview.png"
                            alt="LockedIN Web Landing Page: Like Minds. One Mission."
                            className="web-showcase-img"
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>

            {/* DESIGN SYSTEM */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Design System</span>
                        <h2>Built to scale.</h2>
                        <p>An atomic design system spanning tokens, components, organisms, and templates to ensure consistency across all 9 pages of the app.</p>
                    </div>

                    <div className="ds-grid reveal">
                        <div className="ds-block">
                            <h3>Color Palette</h3>
                            <div className="color-swatches">
                                <div className="swatch-row">
                                    <div className="swatch" style={{background:'#0D8A00'}}></div>
                                    <div className="swatch-info">
                                        <div className="swatch-name">LockedIn Green</div>
                                        <div className="swatch-hex">#0D8A00 · Primary Actions &amp; Active Focus</div>
                                    </div>
                                </div>
                                <div className="swatch-row">
                                    <div className="swatch" style={{background:'#D8F0D4', border:'1px solid #b9e2b3'}}></div>
                                    <div className="swatch-info">
                                        <div className="swatch-name">Soft Mint</div>
                                        <div className="swatch-hex">#D8F0D4 · Selected Chips &amp; Calm Surfaces</div>
                                    </div>
                                </div>
                                <div className="swatch-row">
                                    <div className="swatch" style={{background:'#FCD34D'}}></div>
                                    <div className="swatch-info">
                                        <div className="swatch-name">Reward Gold</div>
                                        <div className="swatch-hex">#FCD34D · Streaks, Crowns &amp; Milestones</div>
                                    </div>
                                </div>
                                <div className="swatch-row">
                                    <div className="swatch" style={{background:'#F7F7F5',border:'1px solid #e8e8e4'}}></div>
                                    <div className="swatch-info">
                                        <div className="swatch-name">Clean Canvas</div>
                                        <div className="swatch-hex">#F7F7F5 · Low-Glare Mobile Surfaces</div>
                                    </div>
                                </div>
                                <div className="swatch-row">
                                    <div className="swatch" style={{background:'#1E1E1E'}}></div>
                                    <div className="swatch-info">
                                        <div className="swatch-name">Charcoal Ink</div>
                                        <div className="swatch-hex">#1E1E1E · High-Contrast Typography</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="ds-block">
                            <h3>Typography System</h3>
                            <div className="type-samples">
                                <div className="type-sample-headline">Space Grotesk</div>
                                <div className="type-sample-label">Headlines: Tech-forward and serious</div>
                                <div className="type-sample-body">Manrope is approachable and highly readable for body copy across all screen sizes.</div>
                                <div className="type-sample-label" style={{marginTop:'4px',marginBottom:'8px'}}>Body: Approachable and readable</div>
                                <div className="type-sample-mono">IBM Plex Mono · 24:38</div>
                                <div className="type-sample-label">Timer/Stats: Precision and urgency</div>
                                <div className="design-token-example">
                                    <div className="design-token-label">Design Token Example</div>
                                    <pre className="design-token-code">--color-primary: #0D8A00;
--color-mint: #D8F0D4;
--color-reward: #FCD34D;
--spacing-unit: 4px;</pre>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mascot note with Real Guided Tutorial Screen */}
                    <div className="mascot-block reveal">
                        <div className="mascot-grid">
                            <button
                                type="button"
                                className="mascot-phone-preview"
                                onClick={() => setLightboxScreen({
                                    img: "/images/lockedin/home-mascot-tutorial.png",
                                    title: "Locke: Guided Onboarding Tutorial",
                                    desc: "Locke walks new users through the Home Screen, daily challenges, and focus sessions with friendly coaching."
                                })}
                                aria-label="View Locke mascot onboarding tutorial screen"
                            >
                                <img src="/images/lockedin/home-mascot-tutorial.png" alt="LockedIn Mascot Guided Tutorial Screen" loading="lazy" />
                            </button>
                            <div className="mascot-content">
                                <h3>Locke &amp; Keyra: The Mascot System</h3>
                                <p>Two characters were designed to embody the product&apos;s dual nature. <strong>Locke</strong> (our disciplined warrior guide, shown in the onboarding walkthrough) represents the 75% serious side: expertise, structure, and coaching. <strong>Keyra</strong> represents the 25% playful side: energy, celebration, and delight. Together they appear at key emotional moments like first-time walkthroughs, session completion, and streak milestones, creating genuine connection without undermining focus.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTING */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Usability Testing</span>
                        <h2>Four rounds. Real findings.</h2>
                        <p>Testing wasn&apos;t a checkbox; it was a continuous feedback loop. Each round surfaced specific issues that drove concrete design changes.</p>
                    </div>

                    <div className="testing-rows reveal">
                        <div className="testing-row">
                            <div className="testing-label">Critical Issue 01</div>
                            <div className="testing-finding">
                                <strong>Partner matching was invisible</strong>
                                <p>40% of users couldn&apos;t find the partner matching option during session setup because it was buried as a secondary control. <strong style={{color:'var(--text-primary)'}}>Fix:</strong> Elevated &ldquo;Find Partner&rdquo; to a co-primary button alongside &ldquo;Start Solo,&rdquo; giving both equal visual weight and clear choice architecture.</p>
                            </div>
                        </div>
                        <div className="testing-row">
                            <div className="testing-label">Critical Issue 02</div>
                            <div className="testing-finding">
                                <strong>Gamification was undermining focus</strong>
                                <p>Early prototypes fired too many point notifications during sessions, and users reported feeling distracted by the very system designed to motivate them. <strong style={{color:'var(--text-primary)'}}>Fix:</strong> Introduced &ldquo;Focus Mode,&rdquo; where gamification elements collapse during active sessions and resurface at completion.</p>
                            </div>
                        </div>
                        <div className="testing-row">
                            <div className="testing-label">Critical Issue 03</div>
                            <div className="testing-finding">
                                <strong>Break end notifications were easy to miss</strong>
                                <p>Users lost track of when breaks ended and couldn&apos;t re-enter their flow state cleanly. <strong style={{color:'var(--text-primary)'}}>Fix:</strong> Progressive audio cue + visual countdown leading into break end, replacing single-moment notification.</p>
                            </div>
                        </div>
                        <div className="testing-row">
                            <div className="testing-label">Testing Rounds</div>
                            <div className="testing-finding">
                                <strong>Paper → Prototype → HiFi → A/B</strong>
                                <p>Round 1 (n=8) validated concepts on paper. Round 2 (n=12) tested interactive flows. Round 3 (n=10) evaluated high-fidelity designs. Round 4 (n=50) ran A/B tests specifically on gamification elements to find the right balance.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* OUTCOMES */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Impact & Outcomes</span>
                        <h2>Numbers that validate design.</h2>
                        <p>Post-testing metrics showed that the gamification system worked well when kept restrained, with engagement numbers exceeding industry benchmarks across the board.</p>
                    </div>

                    <div className="outcomes-grid reveal">
                        <div className="outcome-card">
                            <div className="outcome-num">8.2</div>
                            <div className="outcome-desc">sessions/week per user vs. 5 target</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">91%</div>
                            <div className="outcome-desc">session completion rate (industry avg: 65%)</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">42%</div>
                            <div className="outcome-desc">week-4 retention, an exceptional result for productivity apps</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">73%</div>
                            <div className="outcome-desc">tried partner sessions within first week</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">82</div>
                            <div className="outcome-desc">SUS score (System Usability Scale)</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">+45</div>
                            <div className="outcome-desc">Net Promoter Score from usability testing</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">5K+</div>
                            <div className="outcome-desc">waitlist signups before public launch</div>
                        </div>
                        <div className="outcome-card">
                            <div className="outcome-num">37%</div>
                            <div className="outcome-desc">increase in session completion intent from gamification</div>
                        </div>
                    </div>

                    {/* Quotes */}
                    <div className="quotes-grid reveal">
                        <div className="quote-card">
                            <div className="quote-mark">"</div>
                            <p className="quote-text">Locke and Keyra make me feel like I have a study buddy even when working alone.</p>
                            <div className="quote-author">University student, 24</div>
                        </div>
                        <div className="quote-card">
                            <div className="quote-mark">"</div>
                            <p className="quote-text">The industry matching is genius. Working with other developers keeps me accountable.</p>
                            <div className="quote-author">Software engineer, 29</div>
                        </div>
                        <div className="quote-card">
                            <div className="quote-mark">"</div>
                            <p className="quote-text">Finally, a productivity app that doesn&apos;t make me feel guilty when I struggle.</p>
                            <div className="quote-author">Marketing consultant, 32</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* REFLECTION */}
            <section>
                <div className="container">
                    <div className="reveal">
                        <span className="section-tag">Reflection</span>
                        <h2>What this project taught me.</h2>
                    </div>

                    <div className="reflection-grid reveal">
                        <div className="reflection-block key">
                            <h3>Key Learning</h3>
                            <p>Accountability is emotional, not functional. The moment I stopped designing for task completion and started designing for how it <em>feels</em> to be seen and supported, the whole product sharpened. Gamification requires restraint; too much undermines the very productivity you&apos;re trying to unlock.</p>
                        </div>
                        <div className="reflection-block">
                            <h3>What Worked</h3>
                            <p>Parallel prototyping accelerated decision-making dramatically. The 75/25 design ratio gave the whole team a shared language, and the mascot system turned out to be the most-remembered design element in user testing, proving that emotional design isn&apos;t just decoration.</p>
                        </div>
                        <div className="reflection-block">
                            <h3>What Was Hard</h3>
                            <p>Keeping the MVP scope tight while exciting ideas kept surfacing, working within technical constraints, and getting the team aligned on a single vision when everyone had strong product opinions. That&apos;s where the design sprint paid off.</p>
                        </div>
                        <div className="reflection-block key blue">
                            <h3>Future Vision</h3>
                            <p>AI-powered focus coaching based on session history, enterprise team management for remote companies, integrations with tools like Notion and Linear, and a deeper wellness layer that treats focus and wellbeing as one unified system.</p>
                        </div>
                    </div>

                    <div className="philosophy-block final reveal">
                        <blockquote>&ldquo;The most effective productivity tools don&apos;t just manage tasks; they understand people.&rdquo;</blockquote>
                        <span className="philosophy-attribution">LockedIn Design Philosophy</span>
                    </div>
                </div>
            </section>

            {/* NAVIGATION & NEXT PROJECT */}
            <div className="back-section" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/work" className="back-link">← All Projects</Link>
                <Link href="/work/onamini" className="back-link" style={{ background: 'rgba(114,213,96,0.1)', borderColor: 'rgba(114,213,96,0.3)', color: 'var(--green)' }}>Next Case Study: Onamini →</Link>
            </div>

            {/* CTA */}
            <div className="cta-section">
                <h2>Let&apos;s Create Something Great Together!</h2>
                <p>Have a project in mind or just want to say hello? Reach out and let&apos;s bring your ideas to life.</p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
                    <a href="mailto:alexakerele24@gmail.com" className="cta-btn">Get In Touch ↗</a>
                    <a href="https://www.linkedin.com/in/alexanderakerele" target="_blank" rel="noopener noreferrer" className="cta-btn" style={{ background: '#0a66c2', borderColor: '#0a66c2', color: '#fff' }}>LinkedIn Profile ↗</a>
                </div>
            </div>

            <Footer />

            {/* Fullscreen Screen Lightbox */}
            {lightboxScreen && (
                <div
                    className="screen-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxScreen.title}
                    onClick={() => setLightboxScreen(null)}
                >
                    <button
                        type="button"
                        className="screen-lightbox-close"
                        onClick={() => setLightboxScreen(null)}
                    >
                        Close ✕
                    </button>
                    <div
                        className="screen-lightbox-inner"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={lightboxScreen.img}
                            alt={lightboxScreen.title}
                            className="screen-lightbox-img"
                        />
                        <div className="screen-lightbox-meta">
                            <h4>{lightboxScreen.title}</h4>
                            <p>{lightboxScreen.desc}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

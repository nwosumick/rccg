import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    FiSearch,
    FiPlay,
    FiHeadphones,
    FiArrowUpRight,
    FiCalendar,
    FiUser,
    FiFilter,
} from "react-icons/fi";

import sermons from "../data/sermons";

const Sermons = () => {
    const [search, setSearch] = useState("");
    const [selectedPreacher, setSelectedPreacher] = useState("All");
    const [selectedTopic, setSelectedTopic] = useState("All");

    // ============================================================
    // LATEST SERMON
    // ============================================================

    const latestSermon = sermons[0];

    // ============================================================
    // UNIQUE PREACHERS
    // ============================================================

    const preachers = [
        "All",
        ...new Set(sermons.map((sermon) => sermon.preacher)),
    ];

    // ============================================================
    // UNIQUE TOPICS
    // ============================================================

    const topics = [
        "All",
        ...new Set(sermons.map((sermon) => sermon.topic)),
    ];

    // ============================================================
    // SEARCH + FILTER
    // ============================================================

    const filteredSermons = useMemo(() => {
        return sermons.filter((sermon) => {
            const searchTerm = search.toLowerCase().trim();

            const matchesSearch =
                sermon.title.toLowerCase().includes(searchTerm) ||
                sermon.preacher.toLowerCase().includes(searchTerm) ||
                sermon.topic.toLowerCase().includes(searchTerm);

            const matchesPreacher =
                selectedPreacher === "All" ||
                sermon.preacher === selectedPreacher;

            const matchesTopic =
                selectedTopic === "All" ||
                sermon.topic === selectedTopic;

            return (
                matchesSearch &&
                matchesPreacher &&
                matchesTopic
            );
        });
    }, [search, selectedPreacher, selectedTopic]);

    return (
        <main className="min-h-screen bg-white text-[#0B1F3A]">

            {/* =====================================================
                HERO
            ====================================================== */}

            <section className="relative overflow-hidden bg-[#0B1F3A] pb-20 pt-36">

                <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#5FA8D3]/20 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#5FA8D3]/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="max-w-3xl">

                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#8CC8E8]">
                            Sermons & Messages
                        </p>

                        <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                            Grow in faith.
                            <br />

                            <span className="text-[#8CC8E8]">
                                Listen. Watch. Learn.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                            Explore messages from our pastors and ministers.
                            Watch, listen, and revisit teachings that strengthen
                            your faith and help you grow in your walk with God.
                        </p>

                    </div>

                </div>

            </section>

            {/* =====================================================
                LATEST MESSAGE
            ====================================================== */}

            {latestSermon && (
                <section className="relative mx-auto -mt-10 max-w-7xl px-6 lg:px-8">

                    <div className="overflow-hidden rounded-3xl bg-white shadow-2xl shadow-[#0B1F3A]/10 ring-1 ring-[#0B1F3A]/5">

                        <div className="grid lg:grid-cols-2">

                            {/* IMAGE */}

                            <div className="relative min-h-[300px] overflow-hidden bg-[#EAF4F9] lg:min-h-[420px]">

                                <img
                                    src={latestSermon.thumbnail}
                                    alt={latestSermon.title}
                                    className="h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 via-[#0B1F3A]/10 to-transparent" />

                                <div className="absolute bottom-6 left-6">

                                    <span className="rounded-full bg-[#5FA8D3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                                        Latest Message
                                    </span>

                                </div>

                            </div>

                            {/* CONTENT */}

                            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

                                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#3987B5]">
                                    {latestSermon.topic}
                                </p>

                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
                                    {latestSermon.title}
                                </h2>

                                <div className="mt-5 space-y-3">

                                    <div className="flex items-center gap-3 text-sm text-[#64748B]">

                                        <FiUser className="text-[#3987B5]" />

                                        {latestSermon.preacher}

                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-[#64748B]">

                                        <FiCalendar className="text-[#3987B5]" />

                                        {latestSermon.date}

                                    </div>

                                </div>

                                <p className="mt-6 leading-7 text-[#64748B]">
                                    {latestSermon.description}
                                </p>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                                    <Link
                                        to={`/sermons/${latestSermon.id}`}
                                        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#16375D]"
                                    >
                                        <FiPlay size={16} />

                                        Watch Messages

                                        <FiArrowUpRight
                                            size={15}
                                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                        />
                                    </Link>

                                    {latestSermon.audioUrl && (
                                        <a
                                            href={latestSermon.audioUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B1F3A]/10 px-5 py-3.5 text-sm font-semibold text-[#0B1F3A] transition duration-300 hover:bg-[#F3F8FB]"
                                        >
                                            <FiHeadphones size={16} />
                                            Listen
                                        </a>
                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                </section>
            )}

            {/* =====================================================
                SERMON LIBRARY
            ====================================================== */}

            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

                {/* HEADING */}

                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3987B5]">
                            Sermon Library
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-[#0B1F3A] sm:text-4xl">
                            Explore our messages
                        </h2>

                        <p className="mt-3 max-w-xl text-[#64748B]">
                            Search through previous sermons and find messages
                            that speak to where you are in your journey.
                        </p>

                    </div>

                    <div className="flex items-center gap-2 text-sm text-[#64748B]">

                        <FiFilter className="text-[#3987B5]" />

                        {filteredSermons.length} messages

                    </div>

                </div>

                {/* =================================================
                    SEARCH + FILTERS
                ================================================== */}

                <div className="mt-8 grid gap-3 lg:grid-cols-[1fr_auto_auto]">

                    {/* SEARCH */}

                    <div className="relative">

                        <FiSearch
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                        />

                        <input
                            type="text"
                            placeholder="Search sermons, preachers or topics..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-[#0B1F3A]/10 bg-white py-3.5 pl-11 pr-4 text-sm text-[#0B1F3A] shadow-sm outline-none transition placeholder:text-[#94A3B8] focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                        />

                    </div>

                    {/* PREACHER */}

                    <select
                        value={selectedPreacher}
                        onChange={(e) => setSelectedPreacher(e.target.value)}
                        className="rounded-xl border border-[#0B1F3A]/10 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] shadow-sm outline-none transition focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                    >

                        {preachers.map((preacher) => (
                            <option
                                key={preacher}
                                value={preacher}
                            >
                                {preacher === "All"
                                    ? "All Preachers"
                                    : preacher}
                            </option>
                        ))}

                    </select>

                    {/* TOPIC */}

                    <select
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                        className="rounded-xl border border-[#0B1F3A]/10 bg-white px-4 py-3.5 text-sm text-[#0B1F3A] shadow-sm outline-none transition focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                    >

                        {topics.map((topic) => (
                            <option
                                key={topic}
                                value={topic}
                            >
                                {topic === "All"
                                    ? "All Topics"
                                    : topic}
                            </option>
                        ))}

                    </select>

                </div>

                {/* =================================================
                    SERMON CARDS
                ================================================== */}

                {filteredSermons.length > 0 ? (

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredSermons.map((sermon) => (

                            <article
                                key={sermon.id}
                                className="group overflow-hidden rounded-2xl border border-[#0B1F3A]/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0B1F3A]/10"
                            >

                                {/* THUMBNAIL */}

                                <div className="relative aspect-video overflow-hidden bg-[#EAF4F9]">

                                    <img
                                        src={sermon.thumbnail}
                                        alt={sermon.title}
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-[#0B1F3A]/0 transition duration-300 group-hover:bg-[#0B1F3A]/30" />

                                    {/* PLAY */}

                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0B1F3A] shadow-xl">

                                            <FiPlay
                                                size={21}
                                                className="ml-0.5"
                                            />

                                        </div>

                                    </div>

                                    {/* TOPIC */}

                                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#0B1F3A] shadow-sm backdrop-blur">
                                        {sermon.topic}
                                    </span>

                                </div>

                                {/* CARD CONTENT */}

                                <div className="p-5">

                                    <h3 className="text-xl font-bold text-[#0B1F3A] transition duration-300 group-hover:text-[#3987B5]">
                                        {sermon.title}
                                    </h3>

                                    <div className="mt-3 space-y-2">

                                        <div className="flex items-center gap-2 text-sm text-[#64748B]">

                                            <FiUser
                                                size={14}
                                                className="text-[#3987B5]"
                                            />

                                            {sermon.preacher}

                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-[#64748B]">

                                            <FiCalendar
                                                size={14}
                                                className="text-[#3987B5]"
                                            />

                                            {sermon.date}

                                        </div>

                                    </div>

                                    <p className="mt-4 line-clamp-2 text-sm leading-6 text-[#64748B]">
                                        {sermon.description}
                                    </p>

                                    {/* BOTTOM */}

                                    <div className="mt-5 flex items-center justify-between border-t border-[#0B1F3A]/8 pt-4">

                                        <Link
                                            to={`/sermons/${sermon.id}`}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition hover:text-[#3987B5]"
                                        >
                                            Watch Message

                                            <FiArrowUpRight size={15} />
                                        </Link>

                                        {sermon.audioUrl && (
                                            <a
                                                href={sermon.audioUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Listen to ${sermon.title}`}
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF4F9] text-[#0B1F3A] transition hover:bg-[#D8EDF7]"
                                            >
                                                <FiHeadphones size={16} />
                                            </a>
                                        )}

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    /* =================================================
                        EMPTY STATE
                    ================================================== */

                    <div className="mt-10 rounded-2xl border border-dashed border-[#3987B5]/30 bg-[#F8FBFD] px-6 py-16 text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF4F9]">

                            <FiSearch
                                size={22}
                                className="text-[#3987B5]"
                            />

                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#0B1F3A]">
                            No sermons found
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#64748B]">
                            We couldn't find any sermons matching your search.
                            Try another keyword or change your filters.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setSelectedPreacher("All");
                                setSelectedTopic("All");
                            }}
                            className="mt-5 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#16375D]"
                        >
                            Clear Filters
                        </button>

                    </div>
                )}

            </section>

            {/* =====================================================
                BOTTOM CTA
            ====================================================== */}

            <section className="bg-[#0B1F3A]">

                <div className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-8">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8CC8E8]">
                        Keep Growing
                    </p>

                    <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
                        Let God's Word continue to transform your life.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
                        Revisit a message, discover something new, and continue
                        growing in faith throughout the week.
                    </p>

                </div>

            </section>

        </main>
    );
};

export default Sermons;
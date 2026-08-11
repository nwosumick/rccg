import React from "react";
import { Link, useParams } from "react-router-dom";
import {
    FiArrowLeft,
    FiCalendar,
    FiUser,
    FiHeadphones,
    FiDownload,
    FiShare2,
    FiPlay,
    FiBookOpen,
} from "react-icons/fi";

import sermons from "../data/sermons";

const SermonDetails = () => {
    const { id } = useParams();

    // Find the sermon using the URL ID
    const sermon = sermons.find((item) => item.id === id);

    // ============================================================
    // SHARE SERMON
    // ============================================================

    const handleShare = async () => {
        if (!sermon) return;

        const shareData = {
            title: sermon.title,
            text: `Watch "${sermon.title}" by ${sermon.preacher}`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("Sermon link copied to clipboard!");
            }
        } catch (error) {
            console.log("Sharing cancelled.");
        }
    };

    // ============================================================
    // SERMON NOT FOUND
    // ============================================================

    if (!sermon) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-white px-6">
                <div className="text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF4F9]">
                        <FiBookOpen
                            size={26}
                            className="text-[#3987B5]"
                        />
                    </div>

                    <h1 className="mt-6 text-3xl font-bold text-[#0B1F3A]">
                        Sermon Not Found
                    </h1>

                    <p className="mt-3 max-w-md text-[#64748B]">
                        Sorry, we couldn't find the sermon you're looking for.
                    </p>

                    <Link
                        to="/sermons"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#16375D]"
                    >
                        <FiArrowLeft size={16} />
                        Back to Sermons
                    </Link>

                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white text-[#0B1F3A]">

            {/* =====================================================
                HERO
            ====================================================== */}

            <section className="bg-[#0B1F3A] pb-16 pt-32">

                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <Link
                        to="/sermons"
                        className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
                    >
                        <FiArrowLeft size={16} />
                        Back to Sermons
                    </Link>

                    <div className="mt-10">

                        <span className="inline-flex rounded-full bg-[#5FA8D3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
                            {sermon.topic}
                        </span>

                        <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                            {sermon.title}
                        </h1>

                        <div className="mt-6 flex flex-col gap-3 text-sm text-white/70 sm:flex-row sm:items-center sm:gap-6">

                            <div className="flex items-center gap-2">
                                <FiUser className="text-[#8CC8E8]" />
                                {sermon.preacher}
                            </div>

                            <div className="flex items-center gap-2">
                                <FiCalendar className="text-[#8CC8E8]" />
                                {sermon.date}
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =====================================================
                MAIN CONTENT
            ====================================================== */}

            <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">

                <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">

                    {/* =================================================
                        LEFT CONTENT
                    ================================================== */}

                    <div>

                        {/* =================================================
                            YOUTUBE VIDEO
                        ================================================== */}

                        <div className="overflow-hidden rounded-2xl bg-black shadow-2xl shadow-[#0B1F3A]/10">

                            {sermon.videoId ? (

                                <div className="relative aspect-video w-full">

                                    <iframe
                                        className="absolute inset-0 h-full w-full"
                                        src={`https://www.youtube.com/embed/${sermon.videoId}`}
                                        title={`${sermon.title} - ${sermon.preacher}`}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                    />

                                </div>

                            ) : (

                                <div className="flex aspect-video items-center justify-center bg-[#102A4A] px-6">

                                    <div className="text-center">

                                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10">

                                            <FiPlay
                                                size={26}
                                                className="ml-1 text-[#8CC8E8]"
                                            />

                                        </div>

                                        <h3 className="mt-5 text-xl font-semibold text-white">
                                            Video Coming Soon
                                        </h3>

                                        <p className="mt-2 text-sm text-white/60">
                                            The sermon video will be available here once it has been uploaded.
                                        </p>

                                    </div>

                                </div>

                            )}

                        </div>

                        {/* =================================================
                            ACTION BUTTONS
                        ================================================== */}

                        <div className="mt-5 flex flex-wrap gap-3">

                            {sermon.audioUrl && (
                                <a
                                    href={sermon.audioUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#0B1F3A]/10 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] shadow-sm transition hover:bg-[#F3F8FB]"
                                >
                                    <FiHeadphones
                                        size={17}
                                        className="text-[#3987B5]"
                                    />
                                    Listen to Audio
                                </a>
                            )}

                            {sermon.notesUrl && (
                                <a
                                    href={sermon.notesUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#0B1F3A]/10 bg-white px-5 py-3 text-sm font-semibold text-[#0B1F3A] shadow-sm transition hover:bg-[#F3F8FB]"
                                >
                                    <FiDownload
                                        size={17}
                                        className="text-[#3987B5]"
                                    />
                                    Sermon Notes
                                </a>
                            )}

                            <button
                                onClick={handleShare}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#16375D]"
                            >
                                <FiShare2 size={17} />
                                Share Sermon
                            </button>

                        </div>

                        {/* =================================================
                            DESCRIPTION
                        ================================================== */}

                        <div className="mt-10">

                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3987B5]">
                                About this message
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#0B1F3A]">
                                {sermon.title}
                            </h2>

                            <p className="mt-5 text-base leading-8 text-[#64748B]">
                                {sermon.description}
                            </p>

                        </div>

                        {/* =================================================
                            SCRIPTURE
                        ================================================== */}

                        {sermon.scripture && (
                            <div className="mt-8 rounded-2xl border border-[#5FA8D3]/20 bg-[#F3F8FB] p-6">

                                <div className="flex items-start gap-4">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-white">
                                        <FiBookOpen size={19} />
                                    </div>

                                    <div>

                                        <p className="text-xs font-bold uppercase tracking-wider text-[#3987B5]">
                                            Scripture
                                        </p>

                                        <p className="mt-1 text-lg font-semibold text-[#0B1F3A]">
                                            {sermon.scripture}
                                        </p>

                                    </div>

                                </div>

                            </div>
                        )}

                        {/* =================================================
                            AUDIO PLAYER
                        ================================================== */}

                        {sermon.audioUrl && (
                            <div className="mt-8 rounded-2xl border border-[#0B1F3A]/10 bg-white p-6 shadow-sm">

                                <div className="mb-4 flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                                        <FiHeadphones size={19} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-[#0B1F3A]">
                                            Listen to this message
                                        </h3>

                                        <p className="text-sm text-[#64748B]">
                                            Audio version of the sermon
                                        </p>

                                    </div>

                                </div>

                                <audio
                                    controls
                                    className="w-full"
                                >
                                    <source
                                        src={sermon.audioUrl}
                                        type="audio/mpeg"
                                    />

                                    Your browser does not support the audio player.
                                </audio>

                            </div>
                        )}

                    </div>

                    {/* =================================================
                        RIGHT SIDEBAR
                    ================================================== */}

                    <aside>

                        <div className="sticky top-24 rounded-2xl border border-[#0B1F3A]/10 bg-white p-6 shadow-sm">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#3987B5]">
                                Message Details
                            </p>

                            <div className="mt-6 space-y-6">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                                        <FiUser size={17} />
                                    </div>

                                    <div className="min-w-0">

                                        <p className="text-xs text-[#94A3B8]">
                                            Preacher
                                        </p>

                                        <p className="mt-0.5 font-semibold text-[#0B1F3A]">
                                            {sermon.preacher}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                                        <FiCalendar size={17} />
                                    </div>

                                    <div>

                                        <p className="text-xs text-[#94A3B8]">
                                            Date
                                        </p>

                                        <p className="mt-0.5 font-semibold text-[#0B1F3A]">
                                            {sermon.date}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                                        <FiBookOpen size={17} />
                                    </div>

                                    <div>

                                        <p className="text-xs text-[#94A3B8]">
                                            Topic
                                        </p>

                                        <p className="mt-0.5 font-semibold text-[#0B1F3A]">
                                            {sermon.topic}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            <div className="mt-8 border-t border-[#0B1F3A]/10 pt-6">

                                <p className="text-sm font-semibold text-[#0B1F3A]">
                                    Share this message
                                </p>

                                <button
                                    onClick={handleShare}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#16375D]"
                                >
                                    <FiShare2 size={16} />
                                    Share Sermon
                                </button>

                            </div>

                        </div>

                    </aside>

                </div>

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
                        Continue growing through God's Word.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
                        Explore more messages and discover teachings that
                        encourage, strengthen, and inspire your faith.
                    </p>

                    <Link
                        to="/sermons"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#EAF4F9]"
                    >
                        <FiBookOpen size={17} />
                        Explore More Sermons
                    </Link>

                </div>

            </section>

        </main>
    );
};

export default SermonDetails;


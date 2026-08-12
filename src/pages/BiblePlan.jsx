import React, { useEffect, useState } from "react";
import {
    FiBookOpen,
    FiCheck,
    FiCalendar,
    FiClock,
    FiX,
    FiLoader,
} from "react-icons/fi";

import biblePlan from "../data/biblePlan";
import { BIBLE_ID } from "../config/bible";

const BiblePlan = () => {

    const [completedDays, setCompletedDays] = useState(() => {
        const saved = localStorage.getItem("biblePlanProgress");

        return saved ? JSON.parse(saved) : [];
    });

    const [selectedPassage, setSelectedPassage] = useState(null);
    const [passageText, setPassageText] = useState("");
    const [loadingPassage, setLoadingPassage] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem(
            "biblePlanProgress",
            JSON.stringify(completedDays)
        );
    }, [completedDays]);

    const toggleCompleted = (day) => {
        setCompletedDays((prev) => {
            if (prev.includes(day)) {
                return prev.filter((item) => item !== day);
            }

            return [...prev, day];
        });
    };

    const progress =
        biblePlan.length > 0
            ? Math.round(
                (completedDays.length / biblePlan.length) * 100
            )
            : 0;

    // GET BIBLE PASSAGE
    const openPassage = async (item) => {

        if (!item.passageId) {
            setError(
                "The Bible passage for this reading has not been added yet."
            );
            return;
        }

        setSelectedPassage(item);
        setPassageText("");
        setError("");
        setLoadingPassage(true);

        try {

            const API_KEY = import.meta.env.VITE_BIBLE_API_KEY;

            const response = await fetch(
                `https://rest.api.bible/v1/bibles/${BIBLE_ID}/passages/${item.passageId}?content-type=text&include-titles=true&include-chapter-numbers=true&include-verse-numbers=true`,
                {
                    headers: {
                        "api-key": API_KEY,
                    },
                }
            );

            if (!response.ok) {
                throw new Error(
                    `API request failed with status ${response.status}`
                );
            }

            const data = await response.json();

            setPassageText(data.data.content);

        } catch (error) {

            console.error("Bible API error:", error);

            setError(
                "Unable to load this Bible passage. Please try again."
            );

        } finally {

            setLoadingPassage(false);

        }
    };

    const closePassage = () => {
        setSelectedPassage(null);
        setPassageText("");
        setError("");
    };

    return (
        <main className="min-h-screen bg-white text-[#0B1F3A]">

            {/* HERO */}

            <section className="bg-[#0B1F3A] px-6 pb-20 pt-36 text-center">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8CC8E8]">
                    Bible Reading Plan
                </p>

                <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
                    Grow in God's Word
                </h1>

                <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
                    Follow our Bible reading plan, stay consistent, and
                    grow together in God's Word every day.
                </p>

            </section>


            {/* PROGRESS */}

            <section className="mx-auto max-w-5xl px-6 py-12">

                <div className="rounded-3xl bg-[#F8FBFD] p-6 shadow-lg sm:p-8">

                    <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                                    <FiBookOpen size={22} />
                                </div>

                                <div>

                                    <h2 className="text-xl font-bold">
                                        Your Progress
                                    </h2>

                                    <p className="text-sm text-[#64748B]">
                                        {completedDays.length} of {biblePlan.length} days completed
                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="text-3xl font-bold text-[#3987B5]">
                            {progress}%
                        </div>

                    </div>


                    {/* PROGRESS BAR */}

                    <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#DCEAF1]">

                        <div
                            className="h-full rounded-full bg-[#3987B5] transition-all duration-500"
                            style={{
                                width: `${progress}%`,
                            }}
                        />

                    </div>

                </div>

            </section>


            {/* READING PLAN */}

            <section className="mx-auto max-w-5xl px-6 pb-20">

                <div className="mb-8">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#3987B5]">
                        Daily Reading
                    </p>

                    <h2 className="mt-2 text-3xl font-bold">
                        Follow the plan
                    </h2>

                </div>


                <div className="space-y-4">

                    {biblePlan.map((item) => {

                        const completed =
                            completedDays.includes(item.day);

                        return (

                            <div
                                key={item.day}
                                className={`rounded-2xl border p-5 transition ${completed
                                        ? "border-green-200 bg-green-50"
                                        : "border-[#0B1F3A]/10 bg-white shadow-sm"
                                    }`}
                            >

                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                    <div className="flex items-start gap-4">

                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${completed
                                                    ? "bg-green-100 text-green-600"
                                                    : "bg-[#EAF4F9] text-[#3987B5]"
                                                }`}
                                        >

                                            {completed ? (
                                                <FiCheck size={22} />
                                            ) : (
                                                <FiCalendar size={22} />
                                            )}

                                        </div>


                                        <div>

                                            <p className="text-sm font-semibold text-[#3987B5]">
                                                {item.date ||
                                                    `Day ${item.day}`}
                                            </p>


                                            {/* CLICKABLE PASSAGE */}

                                            <button
                                                onClick={() =>
                                                    openPassage(item)
                                                }
                                                className="mt-1 text-left text-lg font-bold transition hover:text-[#3987B5] hover:underline"
                                            >
                                                {item.reading}
                                            </button>

                                            {item.passageId && (
                                                <p className="mt-1 text-sm text-[#64748B]">
                                                    Click to read passage
                                                </p>
                                            )}

                                        </div>

                                    </div>


                                    {/* COMPLETE BUTTON */}

                                    <button
                                        onClick={() =>
                                            toggleCompleted(item.day)
                                        }
                                        className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${completed
                                                ? "bg-green-600 text-white hover:bg-green-700"
                                                : "bg-[#0B1F3A] text-white hover:bg-[#16375D]"
                                            }`}
                                    >

                                        {completed
                                            ? "Completed"
                                            : "Mark as Completed"}

                                    </button>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </section>


            {/* PASSAGE MODAL */}

            {selectedPassage && (

                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 py-6">

                    <div className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">

                        {/* MODAL HEADER */}

                        <div className="flex items-center justify-between border-b border-gray-200 bg-[#0B1F3A] px-6 py-5">

                            <div>

                                <p className="text-sm font-semibold uppercase tracking-wider text-[#8CC8E8]">
                                    Bible Reading
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-white">
                                    {selectedPassage.reading}
                                </h2>

                            </div>


                            <button
                                onClick={closePassage}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                            >
                                <FiX size={20} />
                            </button>

                        </div>


                        {/* PASSAGE CONTENT */}

                        <div className="max-h-[70vh] overflow-y-auto px-6 py-8 sm:px-10">

                            {loadingPassage && (

                                <div className="flex flex-col items-center justify-center py-16">

                                    <FiLoader
                                        size={30}
                                        className="animate-spin text-[#3987B5]"
                                    />

                                    <p className="mt-4 text-gray-500">
                                        Loading Bible passage...
                                    </p>

                                </div>

                            )}


                            {error && !loadingPassage && (

                                <div className="rounded-xl bg-red-50 p-5 text-center text-red-600">
                                    {error}
                                </div>

                            )}


                            {passageText && !loadingPassage && (

                                <div
                                    className="prose prose-lg max-w-none leading-8 text-gray-700"
                                    dangerouslySetInnerHTML={{
                                        __html: passageText,
                                    }}
                                />

                            )}

                        </div>


                        {/* MODAL FOOTER */}

                        <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">

                            <button
                                onClick={() => {
                                    toggleCompleted(
                                        selectedPassage.day
                                    );
                                    closePassage();
                                }}
                                className="w-full rounded-xl bg-[#0B1F3A] px-6 py-3 font-semibold text-white transition hover:bg-[#16375D]"
                            >
                                {completedDays.includes(
                                    selectedPassage.day
                                )
                                    ? "Completed"
                                    : "Mark as Completed"}
                            </button>

                        </div>

                    </div>

                </div>

            )}


            {/* REMINDER */}

            <section className="bg-[#0B1F3A]">

                <div className="mx-auto max-w-5xl px-6 py-16 text-center">

                    <FiClock
                        size={32}
                        className="mx-auto text-[#8CC8E8]"
                    />

                    <h2 className="mt-4 text-3xl font-bold text-white">
                        Stay consistent
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">
                        Set aside a few minutes every day to read God's Word,
                        reflect on it, and put it into practice.
                    </p>

                </div>

            </section>

        </main>
    );
};

export default BiblePlan;
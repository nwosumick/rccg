import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { FiLock, FiSend } from "react-icons/fi";

const Prayer = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        request: "",
        visibility: "private",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await emailjs.send(
                "service_93w653o",
                "template_pyghv1d",
                {
                    name: formData.name,
                    email: formData.email,
                    request: formData.request,
                    visibility: formData.visibility,
                },
                {
                    publicKey: "Rsx4BVQD0wPxAM35y"
                }
            );

            alert("Prayer request submitted successfully!");

            setFormData({
                name: "",
                email: "",
                request: "",
                visibility: "private",
            });
        } catch (error) {
            console.error("EmailJS Error:", error);

            alert("Something went wrong. Please try again.");
        }

        // Database submission will go here
    };

    return (
        <main className="min-h-screen bg-white">

            {/* HERO */}

            <section className="bg-[#0B1F3A] px-6 pb-20 pt-36 text-center">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#8CC8E8]">
                    Prayer
                </p>

                <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
                    How can we pray for you?
                </h1>

                <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
                    Whatever you are going through, you don't have to face it
                    alone. Share your prayer request with us and our prayer
                    team will stand with you in prayer.
                </p>

            </section>

            {/* FORM */}

            <section className="mx-auto max-w-3xl px-6 py-16">

                <div className="rounded-3xl border border-[#0B1F3A]/10 bg-white p-6 shadow-xl sm:p-10">

                    <div className="mb-8 flex items-center gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF4F9] text-[#3987B5]">
                            <FiLock size={20} />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-[#0B1F3A]">
                                Submit a Prayer Request
                            </h2>

                            <p className="mt-1 text-sm text-[#64748B]">
                                Your request will be handled with care and confidentiality.
                            </p>
                        </div>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* NAME */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#0B1F3A]">
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                required
                                className="w-full rounded-xl border border-[#0B1F3A]/10 px-4 py-3.5 outline-none focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                            />
                        </div>

                        {/* EMAIL */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#0B1F3A]">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                required
                                className="w-full rounded-xl border border-[#0B1F3A]/10 px-4 py-3.5 outline-none focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                            />
                        </div>

                        {/* REQUEST */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#0B1F3A]">
                                Prayer Request
                            </label>

                            <textarea
                                name="request"
                                value={formData.request}
                                onChange={handleChange}
                                placeholder="Tell us how we can pray for you..."
                                rows="7"
                                required
                                className="w-full resize-none rounded-xl border border-[#0B1F3A]/10 px-4 py-3.5 outline-none focus:border-[#3987B5] focus:ring-2 focus:ring-[#3987B5]/10"
                            />
                        </div>

                        {/* VISIBILITY */}

                        <div>
                            <label className="mb-3 block text-sm font-semibold text-[#0B1F3A]">
                                Prayer request visibility
                            </label>

                            <div className="space-y-3">

                                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#0B1F3A]/10 p-4">
                                    <input
                                        type="radio"
                                        name="visibility"
                                        value="private"
                                        checked={formData.visibility === "private"}
                                        onChange={handleChange}
                                        className="mt-1"
                                    />

                                    <div>
                                        <p className="font-semibold text-[#0B1F3A]">
                                            Private
                                        </p>

                                        <p className="mt-1 text-sm text-[#64748B]">
                                            Only the church prayer team can see this request.
                                        </p>
                                    </div>
                                </label>

                                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#0B1F3A]/10 p-4">
                                    <input
                                        type="radio"
                                        name="visibility"
                                        value="public"
                                        checked={formData.visibility === "public"}
                                        onChange={handleChange}
                                        className="mt-1"
                                    />

                                    <div>
                                        <p className="font-semibold text-[#0B1F3A]">
                                            Public Prayer Wall
                                        </p>

                                        <p className="mt-1 text-sm text-[#64748B]">
                                            Your request may be displayed publicly for others to pray with you.
                                        </p>
                                    </div>
                                </label>

                            </div>
                        </div>

                        {/* SUBMIT */}

                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-6 py-4 font-semibold text-white transition hover:bg-[#16375D]"
                        >
                            <FiSend size={18} />
                            Submit Prayer Request
                        </button>

                    </form>

                </div>

            </section>

        </main>
    );
};

export default Prayer;
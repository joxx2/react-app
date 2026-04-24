import { Info, FileText, LayoutDashboard } from "lucide-react";

export default function About() {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="grid md:grid-cols-2 gap-8">

                {/* LEFT CARD */}
                <div className="bg-white rounded-2xl shadow-md p-8">
                    <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full mb-6">
                        <Info className="text-blue-600" />
                    </div>

                    <h1 className="text-4xl font-bold mb-4">About Page</h1>

                    <p className="text-gray-600 mb-4">
                        This project is a simple example of a React application built with
                        React Router for navigation and styled with Tailwind CSS.
                    </p>

                    <p className="text-gray-600 mb-4">
                        It demonstrates a clean folder structure, separate pages for better
                        organization, and a shared layout with a consistent navigation bar.
                    </p>

                    <p className="text-gray-600">
                        The goal is to provide a beginner-friendly starting point for
                        building modern, scalable React apps.
                    </p>
                </div>

                {/* RIGHT CARD */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-md p-8">
                    <h2 className="text-2xl font-semibold mb-6">
                        What this project includes
                    </h2>

                    <div className="space-y-4">
                        <Feature icon="A" text="React Router for page navigation" />
                        <Feature icon="~" text="Tailwind for styling" />
                        <Feature icon={<FileText size={18} />} text="Separate file for each page" />
                        <Feature icon={<LayoutDashboard size={18} />} text="Shared navbar and layout" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function Feature({ icon, text }) {
    return (
        <div className="flex items-center gap-4 bg-white text-gray-800 rounded-xl p-4 shadow">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
                {typeof icon === "string" ? (
                    <span className="text-blue-600 font-bold">{icon}</span>
                ) : (
                    icon
                )}
            </div>
            <p className="font-medium">{text}</p>
        </div>
    );
}
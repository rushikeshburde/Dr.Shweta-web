import React from 'react';
import { Link } from 'react-router-dom';

const ProblemSection = () => {
    const problems = [
        {
            icon: "💊",
            text: '"My only options are hormonal medicines or surgery — no one talks about healing."'
        },
        {
            icon: "😔",
            text: '"My periods are so painful I can\'t function. Doctors say it\'s normal. It\'s not."'
        },
        {
            icon: "⏱️",
            text: '"The doctor sees me for 10 minutes and hands me a prescription. Nobody listens."'
        },
        {
            icon: "😰",
            text: '"I\'ve been trying to conceive for years. The emotional toll is breaking me."'
        },
        {
            icon: "🔁",
            text: '"I\'ve tried everything — Ayurveda, diet changes, doctors — nothing lasts."'
        },
        {
            icon: "💔",
            text: '"I feel like my body is working against me. I\'ve stopped trusting myself."'
        }
    ];

    return (
        <section id="pain" className="bg-[#1a0a2e] py-20">
            <div className="container-custom">
                <div className="tag-custom !bg-white/10 !text-[#d4aaff] mb-4.5">Do you feel this way?</div>
                <h2 className="h2-custom text-white mb-3.5">You Are Not Broken.<br />You Are Just Not Heard.</h2>
                <p className="lead-custom text-[#c9b8e0] mb-10">So many women suffer for years — not because there is no solution, but because no one has ever looked at the whole picture.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {problems.map((problem, index) => (
                        <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start">
                            <span className="text-2xl shrink-0">{problem.icon}</span>
                            <p className="text-[15px] text-[#ddd] leading-relaxed">
                                {problem.text}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-[#c9b8e0] text-[15px] mb-4">If any of this resonates — you are in the right place.</p>
                    <Link to="/appointment" className="btn-primary-custom">
                        Apply for Your Free Discovery Call →
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;

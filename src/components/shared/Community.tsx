const events = [
    { year: "Now", name: "Google Developer Groups on Campus, SZABIST", role: "Core team member" },
    { year: "Now", name: "AWS Student Builder Group, SZABIST", role: "Core team member, events and operations" },
    { year: "2026", name: "TEDxSMIU", role: "Web developer" },
    { year: "2025", name: "+92 Disrupt", role: "Volunteer" },
    { year: "2025", name: "Slush'D Karachi", role: "Volunteer with Katalyst Labs" },
    { year: "2025", name: "CONNEX'25", role: "Volunteer with PSTD" },
    // The year is not confirmed yet, see brain/05-CONTENT.md
    { name: "Imagination Destination", role: "Appraiser and volunteer, Streams International Academy" },
];

export default function Community() {
    return (
        <section id="community" className="bg-sunset py-24">
            <div className="mx-auto grid max-w-[1228px] gap-x-16 gap-y-10 px-6 lg:grid-cols-[1fr_1.4fr]">
                <div>
                    <h2 className="text-[clamp(48px,5vw,68px)] leading-[1.1]">Showing up for the community</h2>
                    <p className="mt-5 max-w-[44ch]">
                        I help run student tech groups and volunteer at events in Karachi. Usually I&apos;m the one sorting logistics and helping
                        people find where to go.
                    </p>
                </div>
                <ul className="border-b-4 border-plum">
                    {events.map((event) => (
                        <li key={event.name} className="border-t-4 border-plum py-4">
                            <p className="flex justify-between gap-x-6 text-xl font-medium">
                                {event.name}
                                {event.year && <span>{event.year}</span>}
                            </p>
                            <p>{event.role}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

import { ShieldCheck, Award, Home, Layers, Zap, Droplets, CheckCircle, AlertTriangle } from "lucide-react";

export const siteConfig = {
    company: {
        name: "Complete Roofing Service",
        legalName: "The Complete Roofing Service (North Wales)",
        year: 1986,
        description: "Serving Chester, North Wales & Flintshire since 1986. Specialists in tile, slate, flat roofs and emergency call-out.",
        logoUrl: "",
        logoHasName: false,
        logoClassName: "",
    },
    contact: {
        phoneFormatted: "01244 536 300",
        phoneUrl: "tel:01244536300",
        whatsappUrl: "https://wa.me/447866936906",
        email: "info@completeroofingservice.co.uk",
        address: "29 Evansleigh Drive, Sandycroft, Deeside, Flintshire, CH5 2PG",
    },
    socials: {
        instagram: "#",
        facebook: "#",
        twitter: "#",
    },
    seo: {
        primaryLocation: "Chester & North Wales",
        heroSubtitle: "Chester & North Wales Roofing Specialists.",
        title: "The Complete Roofing Service | Chester & North Wales Roofers Since 1986",
    },
    trustSignals: {
        guaranteeYears: 10,
        testimonialsCount: "dozens of",
        googleRating: "5.0",
        reviewsCount: "3+",
        platforms: ["google"],
    },
    colors: {
        brandOrange: "#B22222",
        brandDark: "#1a1a1a",
        brandGray: "#f4f4f4",
    },
    heroImage: "https://images.unsplash.com/photo-1635424710928-0544e8512eae?auto=format&fit=crop&q=80&w=2000",
    guarantees: [
        { title: "All Works Guaranteed", icon: ShieldCheck },
        { title: "Fully Insured", icon: ShieldCheck },
        { title: "Est. 1986", icon: Award },
        { title: "24hr Emergency Call-out", icon: AlertTriangle },
    ],
    services: [
        {
            title: "Tile & Slate Roofs",
            description: "Expert installations and repairs for pitched tile and slate roofing across North Wales.",
            icon: Home,
            image: "/images/pitched_roof.png"
        },
        {
            title: "Flat Roofs",
            description: "Durable flat roofing solutions including EPDM, felt and flat-to-pitched conversions.",
            icon: Layers,
            image: "/images/flat_rubber_roof.png"
        },
        {
            title: "Emergency & Storm Repairs",
            description: "24-hour emergency call-out for storm damage, active leaks and urgent repairs.",
            icon: Zap,
            image: "/images/emergency_roof_repair.png"
        },
        {
            title: "Guttering & Fascias",
            description: "uPVC fascias, soffits, cladding, and guttering replacement and repair.",
            icon: Droplets,
            image: "/images/upvc_fascias.png"
        },
        {
            title: "Lead Bays & Valleys",
            description: "Specialist lead bays, valleys and flashing work for long-lasting weatherproofing.",
            icon: CheckCircle,
            image: "/images/pitched_roof.png"
        },
        {
            title: "Insurance Works",
            description: "We work directly with insurance companies for storm and weather damage claims.",
            icon: ShieldCheck,
            image: "/images/emergency_roof_repair.png"
        }
    ],
    projects: [
        {
            title: "Full Slate Re-Roof",
            location: "Flintshire",
            before: "/images/before_slate.png",
            after: "/images/after_slate.png"
        },
        {
            title: "Flat to Pitched Conversion",
            location: "Chester",
            before: "/images/before_flat.png",
            after: "/images/after_flat.png"
        }
    ],
    reviews: [
        {
            name: "Sarah F.",
            role: "Homeowner",
            text: "Done our new roof — quick and professional. Really happy with the result and would highly recommend to anyone in North Wales.",
            rating: 5
        },
        {
            name: "Thomas Doran",
            role: "Homeowner",
            text: "Having recently had some work carried out by The Complete Roofing Service I am very pleased with the work. Thorough, tidy and great value.",
            rating: 5
        },
        {
            name: "Rebecca Evans",
            role: "Homeowner, Deeside",
            text: "Called them out for an emergency leak during a storm. They were with us within hours and had it fixed properly the same day. Absolutely brilliant service.",
            rating: 5
        },
        {
            name: "Mark Hughes",
            role: "Landlord, Chester",
            text: "Used them twice now for rental properties. Always reliable, always tidy and the pricing is fair. Will keep using them for all my roofing work.",
            rating: 5
        }
    ],
    faqs: [
        {
            question: "Do you offer free quotes?",
            answer: <>Yes — we provide a completely free, no-obligation quotation for all customers across <strong className="font-medium text-brand-dark">Chester, North Wales, and Flintshire</strong>. Just give us a call or drop us an email.</>
        },
        {
            question: "Do you offer 24-hour emergency call-out?",
            answer: <>Absolutely. The Complete Roofing Service operates a <strong className="font-medium text-brand-dark">24-hour emergency call-out service</strong>. Whether it's an active leak or storm damage, we aim to be with you as quickly as possible.</>
        },
        {
            question: "What areas do you cover?",
            answer: <>We cover a wide area including <span className="bg-red-50 text-brand-orange font-medium px-2 py-0.5 rounded-md inline-block mb-1">Chester, Flintshire, Wrexham, Wirral, Conwy, Llandudno</span> and across North Wales. If you're unsure, give us a call.</>
        },
        {
            question: "How long have you been trading?",
            answer: <>We have been serving the North Wales and Chester area since <strong className="font-medium text-brand-dark">1986</strong> — over 35 years of experience you can trust.</>
        },
        {
            question: "Are all your works guaranteed?",
            answer: <>Yes. All works carried out by The Complete Roofing Service are fully guaranteed. We stand behind every job we complete to the highest standard.</>
        },
        {
            question: "Do you handle insurance claims?",
            answer: <>Yes — we work directly with insurance companies for storm and weather damage claims, making the process as smooth as possible for homeowners across <strong className="font-medium text-brand-dark">Chester and North Wales</strong>.</>
        }
    ]
};

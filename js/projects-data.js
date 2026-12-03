/* =====================================================================
   PROJECT DATA — single source for the home page, projects.html and
   project.html. Images live in img/projects/<id>/.
   Clicking a card opens `url` (the live site) in a new tab; a project
   without `url` shows "Link coming soon" and is not clickable.
   Optional `highlight` shows a badge on the card (e.g. a key integration).
   To add a project: add an entry below. `cover` and `sections` are
   optional: without them the card shows an icon placeholder and the
   detail page skips the gallery. To add screenshots, drop them in
   img/projects/<id>/ and set cover: 'cover.jpg' and sections.
   ===================================================================== */

const PROJECT_CATEGORIES = {
    office: 'Office Projects',
    freelance: 'Freelance',
    products: 'My Own Products'
};

/* helper: build a numbered list of gallery items, e.g. pages('01'..'12') */
function pfRange(from, to, captions) {
    const out = [];
    for (let i = from; i <= to; i++) {
        const n = String(i).padStart(2, '0');
        out.push({ src: n + '.jpg', caption: (captions && captions[i]) || '' });
    }
    return out;
}

const PROJECTS = [{
        id: 'hrms',
        title: 'HRMS',
        subtitle: 'Human Resource Management System',
        category: 'office',
        featured: true,
        icon: 'fas fa-users-cog',
        client: 'HR management platform',
        url: 'https://hrms.m7corporation.com/',
        year: 'Aug 2026 – Present',
        tools: ['Django', 'Python', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
        deliverables: ['Employee management', 'Attendance', 'Leave management', 'Payroll support', 'Role-based authentication'],
        summary: 'An HR management platform covering employee management, attendance, leave management, payroll support and role-based authentication.',
        details: [
            'Built separate dashboards for HR and for employees, with secure data handling and role-based access.'
        ],
        sections: []
    },
    {
        id: 'ai-calling',
        title: 'AI Calling Platform (CRM)',
        subtitle: 'AI-based calling platform for customer communication',
        category: 'office',
        featured: true,
        icon: 'fas fa-phone-volume',
        client: 'AI calling CRM',
        url: 'https://voixoai.m7corporation.com/',
        year: 'Apr 2026 – Present',
        tools: ['React.js', 'Node.js', 'REST APIs'],
        deliverables: ['React.js frontend', 'Call management', 'REST API integration'],
        summary: 'An AI-based calling platform that automates voice interactions and customer communication.',
        details: [
            'Built the React.js frontend and integrated Node.js REST APIs for call management.'
        ],
        sections: []
    },
    {
        id: 'comm-ai',
        title: 'Comm AI',
        subtitle: 'Customer interaction automation',
        category: 'office',
        featured: true,
        icon: 'fas fa-comments',
        client: 'AI communication platform',
        url: 'https://commai.m7corporation.com/',
        year: 'Apr 2026 – Present',
        tools: ['React.js', 'Node.js', 'API Integration'],
        deliverables: ['Conversation management UI', 'Responsive interfaces', 'Backend API integration'],
        summary: 'An AI-powered communication platform that automates customer interactions and business workflows.',
        details: [
            'Built responsive React.js interfaces for managing conversations and integrated the backend APIs.'
        ],
        sections: []
    },
    {
        id: 'custom-song',
        title: 'A Custom Song',
        subtitle: 'AI-powered personalised song platform',
        category: 'office',
        featured: true,
        icon: 'fas fa-music',
        client: 'Customer-facing AI platform',
        url: 'https://acustomsong.com/',
        year: 'Jul 2025 – Sep 2025',
        tools: ['React.js', 'Django', 'JavaScript', 'HTML', 'CSS'],
        deliverables: ['Responsive interfaces', 'Form integration'],
        summary: 'A customer-facing, AI-powered platform for creating personalised songs based on user preferences and occasions.',
        details: [
            'Built responsive interfaces and integrated forms across desktop and mobile.'
        ],
        sections: []
    },
    {
        id: 'thaagam-org',
        title: 'Thaagam Org',
        subtitle: 'Donor and volunteer platform for an NGO',
        category: 'office',
        featured: true,
        icon: 'fas fa-hand-holding-heart',
        client: 'Thaagam Foundation (thaagam.org)',
        url: 'https://thaagam.org',
        year: 'Apr 2024 – Present',
        tools: ['React.js', 'Python', 'Django'],
        deliverables: ['Donation workflows', 'Volunteer registration', 'Campaign management'],
        summary: 'The official NGO website, with donation workflows, volunteer registration and campaign management.',
        details: [
            'Built responsive React.js components and improved site performance.'
        ],
        sections: []
    },
    {
        id: 'arthamandapam',
        title: 'Arthamandapam',
        subtitle: 'Advertising agency website',
        category: 'freelance',
        featured: true,
        icon: 'fas fa-bullhorn',
        client: 'Arthamandapam Advertising, Tamil Nadu',
        url: 'https://arthamandapam.com/',
        tools: ['Website', 'Responsive Design'],
        deliverables: ['Services pages', 'Portfolio', 'Tamil content'],
        summary: 'A marketing website for Arthamandapam, a 360° advertising, branding, digital marketing and event management agency in Tamil Nadu with over 16 years of experience.',
        details: [
            'The site presents their services, portfolio and Tamil content work to help them reach new clients.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'touch-solar',
        title: 'Touch Solar Power',
        subtitle: 'Solar services website',
        category: 'freelance',
        featured: true,
        icon: 'fas fa-solar-panel',
        client: 'Touch Solar Power',
        url: 'https://touchsolarpower.in/',
        tools: ['Website', 'Responsive Design'],
        deliverables: ['Service pages', 'Visit request'],
        summary: 'A service website for Touch Solar Power, a provider of residential and commercial solar installation, maintenance, cleaning, inspection and repair.',
        details: [
            'The site explains each service clearly and makes it easy for customers to request a visit.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'walvis-bay',
        title: 'Walvis Bay Supplies',
        subtitle: 'Industrial supplies website',
        category: 'freelance',
        featured: true,
        icon: 'fas fa-industry',
        client: 'Walvis Bay Supplies, Namibia',
        url: 'https://www.wbvsupplies.com/',
        tools: ['React.js', 'Node.js', 'MongoDB'],
        deliverables: ['Product catalogue', 'Enquiry system', 'Responsive browsing'],
        summary: 'A product catalogue and enquiry website for an industrial supplies company.',
        details: [
            'Built with a React frontend for fast, responsive browsing, a Node.js backend for a scalable server-side architecture, and MongoDB to manage products and enquiries with flexibility and speed.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'parikarna',
        title: 'Parikarna',
        subtitle: 'Club management portal for a football club',
        category: 'freelance',
        featured: true,
        icon: 'fas fa-futbol',
        client: 'Parikarna Sports World',
        url: 'https://parikarna.in/',
        tools: ['Member Portal', 'Admin Dashboard'],
        deliverables: ['Member registration', 'Profiles', 'Attendance tracking', 'Training materials', 'Admin dashboard'],
        summary: 'A secure member portal for a football club, where members register as players or participants.',
        details: [
            'Members manage their profiles, track attendance and access training materials, match strategies and club documents. An admin dashboard keeps member data organised and gives the club full control over its resources.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'web-invitation',
        title: 'Web Invitation',
        subtitle: 'Digital wedding invitation platform',
        category: 'products',
        featured: true,
        icon: 'fas fa-envelope-open-text',
        client: 'Own product (live SaaS)',
        url: 'https://webinvitation.yumonix.in/',
        tools: ['Razorpay', 'React.js', 'Django', 'Python', 'REST APIs', 'PostgreSQL'],
        highlight: 'Razorpay payment gateway integrated',
        deliverables: ['Themed templates', 'RSVP dashboard', 'AI card import', 'Razorpay payments', 'Credit wallet'],
        summary: 'A live SaaS platform to create and publish digital wedding and event invitations, shared as a single WhatsApp link, with <strong>Razorpay payments</strong> for pay-to-publish. Users pick a theme, add events, photos and an entry video, then publish. Guests RSVP from the same page with no app install.',
        details: [
            'Themed templates with entry video, countdown, event schedule and Google Maps links.',
            'Real-time RSVP dashboard with guest tracking and CSV export.',
            'AI card import to auto-fill names, dates and venues from an image or PDF.',
            '<strong>Razorpay payment gateway</strong> for credit-based pay-to-publish, with order creation and payment verification.',
            'Authentication, credit wallet and mobile-first responsive UI.'
        ],
        sections: []
    },
    {
        id: 'autojob',
        title: 'Auto Job Apply',
        subtitle: 'Job search on autopilot, but honest',
        category: 'products',
        featured: true,
        icon: 'fas fa-briefcase',
        client: 'Own product',
        url: 'https://autojobapply.pythonanywhere.com/',
        tools: ['Django', 'Python', 'Celery', 'Redis', 'Playwright', 'HTMX'],
        deliverables: ['Job discovery', 'Profile match scoring', 'ATS resume tailoring', 'Application tracking', 'Inbox reply tracking'],
        summary: 'AutoJob finds jobs on LinkedIn, Naukri and Apna, scores each one against your real profile, tailors an ATS-friendly resume from facts you confirmed, and follows every application through to the replies in your inbox.',
        details: [
            'Free tools, your own keys, nothing invented.'
        ],
        sections: []
    },
    {
        id: 'yumonix-billing',
        title: 'Yumonix Billing',
        subtitle: 'Cloud billing software for small businesses',
        category: 'products',
        featured: true,
        icon: 'fas fa-file-invoice-dollar',
        client: 'Own product (Yumonix)',
         url: 'https://yumonixbilling.pythonanywhere.com/',
        tools: ['Django', 'Python'],
        deliverables: ['Customers', 'Vendors', 'Invoices', 'Subscriptions', 'Payments'],
        summary: 'A Django-based billing portal for small businesses to manage customers, vendors, invoices, subscriptions and payments in one place.',
        details: [
            'Built to be secure, responsive and simple to use, it cuts the time spent on manual billing and keeps financial data organised and accessible on any device.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'preshop',
        title: 'PreShop',
        subtitle: 'E-commerce store',
        category: 'products',
        featured: true,
        icon: 'fas fa-shopping-bag',
        client: 'Own product',
        url: 'https://preshop.pythonanywhere.com/',
        tools: ['E-Commerce', 'Admin Panel'],
        deliverables: ['Cart & Buy Now', 'QR code payments', 'Order tracking', 'Invoice generation', 'Product reviews', 'Admin panel'],
        summary: 'A fully dynamic e-commerce platform. Customers browse products, add to cart, use Buy Now and pay securely through QR code payments, with order tracking, invoice generation and product reviews.',
        details: [
            'The admin panel covers product and category management, order processing, payment verification, transaction history and review moderation.'
        ],
        cover: 'cover.jpg',
        sections: []
    },
    {
        id: 'gst-invoice',
        title: 'GST Invoice Generator',
        subtitle: 'GST-compliant invoicing tool',
        category: 'products',
        featured: true,
        icon: 'fas fa-receipt',
        client: 'Own product',
         url: 'https://invoice-generator-bice-eta.vercel.app/',
        tools: ['Invoicing', 'GST'],
        deliverables: ['GST tax calculation', 'Itemised cart', 'Client management', 'Invoice download'],
        summary: 'A fast invoice generator with GST-compliant tax calculations.',
        details: [
            'Users add products or services to an itemised cart, manage clients and download professional invoices instantly. Built to make billing and financial documentation quick for small traders and freelancers.'
        ],
        cover: 'cover.jpg',
        sections: []
    }
];

function pfImg(p, file) {
    return 'img/projects/' + p.id + '/' + file;
}

function pfCount(p) {
    return (p.sections || []).reduce((n, s) => n + s.items.length, 0);
}

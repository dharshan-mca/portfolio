const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = path.resolve(__dirname);
const GITHUB_USERNAME = 'dharshan-mca';

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.txt': 'text/plain; charset=utf-8',
    '.pdf': 'application/pdf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf'
};

// Rich baseline metadata for Dharshan's GitHub repositories
const REPO_ENRICHMENTS = {
    'Land_acqisition': {
        displayName: 'LandPredict AI — Land Acquisition Delay Predictor',
        badge: 'AI & Machine Learning',
        description: 'Predictive Analytics System (SIH26017) built for Ministry of Rural Development. Features calibrated XGBoost gradient boosting, SHAP explainable AI, and survival analysis to detect project delays early.',
        languages: ['Python', 'XGBoost', 'Scikit-Learn', 'SHAP', 'Pandas', 'Streamlit'],
        categories: ['ai-ml', 'python', 'datascience'],
        topics: ['machine-learning', 'explainable-ai', 'xgboost', 'predictive-analytics', 'sih2026'],
        liveDemo: null,
        demoVideo: null
    },
    'ShopSphere': {
        displayName: 'ShopSphere — Full-Stack E-Commerce Platform',
        badge: 'Full Stack Web App',
        description: 'Modern production-grade e-commerce application built with React, TypeScript, Tailwind CSS, Node.js, Express, and Prisma ORM with role-based auth and checkout workflow.',
        languages: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'Tailwind CSS'],
        categories: ['fullstack', 'webdev'],
        topics: ['ecommerce', 'react', 'typescript', 'fullstack', 'prisma', 'express'],
        liveDemo: null,
        demoVideo: null
    },
    'Taxi': {
        displayName: 'CityRide Taxi — Cab Booking & Fleet Dispatch Web Platform',
        badge: 'Web Application & Dispatch System',
        description: 'Interactive cab booking platform featuring an instant fare calculator, fleet management, booking workflow, and user/driver portals. Successfully deployed on GitHub Pages.',
        languages: ['HTML5', 'CSS3', 'JavaScript', 'Python (Flask)', 'SQLite'],
        categories: ['fullstack', 'webdev'],
        topics: ['taxi-booking', 'fleet-management', 'web-app', 'github-pages', 'flask'],
        liveDemo: 'https://dharshan-mca.github.io/Taxi/',
        demoVideo: null
    },
    'BakeStock': {
        displayName: 'BakeStock — Offline Bakery & Inventory Management',
        badge: 'Android Native Application',
        description: 'Production-grade offline-first Android application built with Kotlin, Jetpack Compose, Material 3, and Room DB for commercial bakeries with recipe scaling and atomic batching.',
        languages: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room Database', 'MVVM', 'SQLite'],
        categories: ['android'],
        topics: ['android', 'kotlin', 'jetpack-compose', 'offline-first', 'room-database'],
        liveDemo: null,
        demoVideo: null
    },
    'spendsense': {
        displayName: 'SpendSense — Smart Android UPI Expense Tracker',
        badge: 'Android FinTech Application',
        description: 'Modern Android personal finance and UPI expense tracking app built with Kotlin, Jetpack Compose, and Room Database featuring automated notification parsing and spending visualization.',
        languages: ['Kotlin', 'Jetpack Compose', 'Room DB', 'Material 3', 'Liquid Glass UI'],
        categories: ['android'],
        topics: ['android', 'kotlin', 'jetpack-compose', 'expense-tracker', 'fintech'],
        liveDemo: null,
        demoVideo: null
    },
    'Wayfare': {
        displayName: 'WAYFARE — Smart Trip Planner & Tourism Web Platform',
        badge: 'Full Stack Web Application',
        description: 'Comprehensive tourism management and trip planning platform allowing destination discovery, package bookings, secure payments, and interactive travel itinerary management.',
        languages: ['Python', 'Flask', 'HTML5', 'CSS3', 'JavaScript', 'SQLite'],
        categories: ['fullstack', 'python', 'webdev'],
        topics: ['flask', 'travel-planner', 'full-stack', 'python', 'sqlite'],
        liveDemo: null,
        demoVideo: null
    },
    'MKCE_MCA_Java_Training_Dharshan': {
        displayName: 'MCA Advanced Java Programming Repository',
        badge: 'Java Software Engineering',
        description: 'Academic and practical repository covering core Java, object-oriented design patterns, collections framework, multi-threading, algorithmic problem solving, and JDBC connectivity.',
        languages: ['Java', 'OOP', 'Data Structures', 'JDBC', 'Design Patterns'],
        categories: ['java'],
        topics: ['java', 'oop', 'data-structures', 'algorithms', 'mca'],
        liveDemo: null,
        demoVideo: null
    },
    'portfolio': {
        displayName: 'Developer Portfolio Website',
        badge: 'Web Portfolio & Showcase',
        description: 'Personal portfolio website engineered with clean semantic HTML5, CSS3 glassmorphism, responsive UI, theme toggling, and real-time GitHub API repository synchronization.',
        languages: ['HTML5', 'CSS3', 'JavaScript', 'Node.js'],
        categories: ['webdev'],
        topics: ['portfolio', 'glassmorphism', 'javascript', 'responsive-design'],
        liveDemo: 'https://dharshan-mca.github.io/portfolio/',
        demoVideo: null
    }
};

// In-Memory GitHub Cache (15-minute TTL)
let githubCache = {
    user: null,
    repos: null,
    userLastFetched: 0,
    reposLastFetched: 0
};

function fetchGitHubHttps(apiPath) {
    return new Promise((resolve, reject) => {
        https.get('https://api.github.com' + apiPath, {
            headers: {
                'User-Agent': 'Dharshan-Portfolio-Server/1.0',
                'Accept': 'application/vnd.github.v3+json'
            }
        }, res => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve({ statusCode: res.statusCode, headers: res.headers, data: JSON.parse(data) });
                } catch(e) {
                    resolve({ statusCode: res.statusCode, headers: res.headers, data: null });
                }
            });
        }).on('error', reject);
    });
}

async function getGitHubUser(force = false) {
    const now = Date.now();
    if (!force && githubCache.user && (now - githubCache.userLastFetched < 15 * 60 * 1000)) {
        return { source: 'cache', user: githubCache.user };
    }

    try {
        const res = await fetchGitHubHttps(`/users/${GITHUB_USERNAME}`);
        if (res.statusCode === 200 && res.data && res.data.login) {
            githubCache.user = res.data;
            githubCache.userLastFetched = now;
            return { source: 'live', user: res.data };
        }
    } catch (e) {
        // Fallback to cache or baseline
    }

    const baselineUser = {
        login: GITHUB_USERNAME,
        name: 'Dharshan P',
        avatar_url: 'https://avatars.githubusercontent.com/u/270624361?v=4',
        html_url: `https://github.com/${GITHUB_USERNAME}`,
        bio: 'Software Developer & MCA Student. Specialized in Full Stack, Android, and AI Solutions.',
        public_repos: 8,
        followers: 0,
        following: 0
    };
    return { source: 'fallback', user: githubCache.user || baselineUser };
}

async function getGitHubRepos(force = false) {
    const now = Date.now();
    if (!force && githubCache.repos && (now - githubCache.reposLastFetched < 15 * 60 * 1000)) {
        return { source: 'cache', repos: githubCache.repos };
    }

    let rawRepos = [];
    let isLive = false;

    try {
        const res = await fetchGitHubHttps(`/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
        if (res.statusCode === 200 && Array.isArray(res.data)) {
            rawRepos = res.data.filter(r => !r.fork);
            isLive = true;
        }
    } catch (e) {
        // network issue or rate limit
    }

    // If live fetch was empty or failed, use keys from REPO_ENRICHMENTS
    if (rawRepos.length === 0) {
        rawRepos = Object.keys(REPO_ENRICHMENTS).map(name => ({
            name,
            html_url: `https://github.com/${GITHUB_USERNAME}/${name}`,
            description: null,
            language: REPO_ENRICHMENTS[name].languages[0] || 'Code',
            stargazers_count: 0,
            fork: false,
            has_pages: name === 'Taxi',
            homepage: name === 'Taxi' ? 'https://dharshan-mca.github.io/Taxi/' : null,
            updated_at: new Date().toISOString()
        }));
    }

    // Enrich repositories
    const enrichedRepos = rawRepos.map(repo => {
        const enrichment = REPO_ENRICHMENTS[repo.name] || {};
        const title = enrichment.displayName || repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        const description = repo.description || enrichment.description || `Software development project by ${GITHUB_USERNAME}.`;
        const languages = enrichment.languages || (repo.language ? [repo.language] : ['Software']);
        const categories = enrichment.categories || (repo.language ? [repo.language.toLowerCase()] : ['other']);
        const badge = enrichment.badge || (categories[0] ? categories[0].toUpperCase() : 'PROJECT');
        
        // Live Demo Detection
        let liveDemoUrl = null;
        if (repo.has_pages) {
            liveDemoUrl = `https://${GITHUB_USERNAME}.github.io/${repo.name}/`;
        } else if (repo.homepage && repo.homepage.startsWith('http')) {
            liveDemoUrl = repo.homepage;
        } else if (enrichment.liveDemo) {
            liveDemoUrl = enrichment.liveDemo;
        }

        return {
            id: repo.name,
            name: repo.name,
            displayName: title,
            badge,
            description,
            language: repo.language || languages[0],
            languages,
            categories,
            topics: repo.topics || enrichment.topics || [],
            html_url: repo.html_url,
            stars: repo.stargazers_count || 0,
            forks: repo.forks_count || 0,
            updated_at: repo.updated_at,
            has_pages: repo.has_pages || false,
            liveDemoUrl,
            demoVideoUrl: enrichment.demoVideo || null
        };
    });

    githubCache.repos = enrichedRepos;
    githubCache.reposLastFetched = now;

    return {
        source: isLive ? 'live' : 'fallback',
        repos: enrichedRepos
    };
}

const server = http.createServer((req, res) => {
    try {
        const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
        let pathname = decodeURIComponent(parsedUrl.pathname);

        // API: GitHub User Profile
        if (pathname === '/api/github/user') {
            const force = parsedUrl.searchParams.get('refresh') === '1';
            getGitHubUser(force).then(data => {
                res.writeHead(200, {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(JSON.stringify(data));
            }).catch(err => {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            });
            return;
        }

        // API: GitHub Repositories
        if (pathname === '/api/github/repos') {
            const force = parsedUrl.searchParams.get('refresh') === '1';
            getGitHubRepos(force).then(data => {
                res.writeHead(200, {
                    'Content-Type': 'application/json; charset=utf-8',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(JSON.stringify(data));
            }).catch(err => {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: err.message }));
            });
            return;
        }

        if (pathname === '/') {
            pathname = '/index.html';
        }

        const safePath = path.normalize(path.join(PUBLIC_DIR, pathname));

        // Prevent directory traversal
        if (!safePath.startsWith(PUBLIC_DIR)) {
            res.writeHead(403, { 'Content-Type': 'text/plain' });
            res.end('403 Forbidden');
            return;
        }

        fs.stat(safePath, (err, stats) => {
            if (err || !stats.isFile()) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found: ' + pathname);
                return;
            }

            const ext = path.extname(safePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';

            // Support HTTP Range requests (crucial for smooth video seeking & streaming)
            const range = req.headers.range;
            if (range && ext === '.mp4') {
                const parts = range.replace(/bytes=/, '').split('-');
                const start = parseInt(parts[0], 10);
                const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;

                if (start >= stats.size || end >= stats.size) {
                    res.writeHead(416, {
                        'Content-Range': `bytes */${stats.size}`
                    });
                    return res.end();
                }

                const chunksize = (end - start) + 1;
                const file = fs.createReadStream(safePath, { start, end });
                res.writeHead(206, {
                    'Content-Range': `bytes ${start}-${end}/${stats.size}`,
                    'Accept-Ranges': 'bytes',
                    'Content-Length': chunksize,
                    'Content-Type': contentType
                });
                file.pipe(res);
            } else {
                res.writeHead(200, {
                    'Content-Length': stats.size,
                    'Content-Type': contentType,
                    'Accept-Ranges': 'bytes'
                });
                fs.createReadStream(safePath).pipe(res);
            }
        });
    } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Internal Server Error');
    }
});

let currentPort = Number(PORT);

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        currentPort++;
        console.warn(`\n[NOTICE] Port ${currentPort - 1} is already in use. Retrying on port ${currentPort}...`);
        setTimeout(() => {
            server.listen(currentPort);
        }, 300);
    } else {
        console.error('Server error:', err);
    }
});

server.listen(currentPort, () => {
    console.log(`\n========================================`);
    console.log(`  Dharshan P - Portfolio Server Running `);
    console.log(`  Local URL: http://localhost:${currentPort}`);
    console.log(`  GitHub Integration: @${GITHUB_USERNAME}`);
    console.log(`========================================\n`);
});

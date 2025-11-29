// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate blocks on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe all blocks and feature cards
document.querySelectorAll('.block, .feature-card, .crypto-card, .tech-item').forEach(el => {
    observer.observe(el);
});

// Connect wallet button interaction
document.querySelector('.connect-btn').addEventListener('click', function() {
    this.textContent = 'Connecting...';
    this.style.opacity = '0.7';
    
    setTimeout(() => {
        this.textContent = 'Wallet Connected!';
        this.style.background = 'linear-gradient(45deg, #00ff88, #00cc66)';
        this.style.opacity = '1';
        
        // Create a cool particle effect
        createParticles(this.getBoundingClientRect());
    }, 2000);
});

// Particle effect function
function createParticles(rect) {
    const particles = 20;
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            animation: particleFly 1s ease-out forwards;
            z-index: 1000;
        `;
        
        const angle = (i / particles) * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        
        particle.style.setProperty('--endX', Math.cos(angle) * distance + 'px');
        particle.style.setProperty('--endY', Math.sin(angle) * distance + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Add CSS for particle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFly {
        0% {
            transform: translate(0, 0);
            opacity: 1;
        }
        100% {
            transform: translate(var(--endX), var(--endY));
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Real-time price updates (mock data)
function updatePrices() {
    const prices = {
        btc: 42158.30 + (Math.random() - 0.5) * 1000,
        eth: 2534.67 + (Math.random() - 0.5) * 50,
        bnb: 312.45 + (Math.random() - 0.5) * 10
    };
    
    document.querySelectorAll('.crypto-price').forEach(priceEl => {
        const crypto = priceEl.closest('.crypto-card').classList[1];
        const currentPrice = prices[crypto];
        const change = currentPrice - parseFloat(priceEl.textContent.replace('$', '').replace(',', ''));
        
        priceEl.textContent = `$${currentPrice.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        
        // Flash green/red based on price movement
        if (Math.abs(change) > 0.01) {
            priceEl.style.color = change > 0 ? '#00ff88' : '#ff4444';
            setTimeout(() => {
                priceEl.style.color = 'var(--primary)';
            }, 1000);
        }
    });
}

// Update prices every 5 seconds
setInterval(updatePrices, 5000);

// Add parallax effect to background elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.querySelector('.crypto-bg').style.transform = `translateY(${rate}px)`;
});

// Typing effect for hero description
const heroDesc = "Decentralized. Transparent. Immutable. The future is here.";
let descIndex = 0;
const descElement = document.querySelector('.hero-desc');

function typeWriter() {
    if (descIndex < heroDesc.length) {
        descElement.textContent += heroDesc.charAt(descIndex);
        descIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing effect when page loads
window.addEventListener('load', () => {
    descElement.textContent = '';
    setTimeout(typeWriter, 1000);
});

// Add glow effect to interactive elements
document.querySelectorAll('button, .feature-card, .crypto-card').forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.3)';
    });
    
    el.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

console.log('🚀 CryptoVerse Website Loaded Successfully!');
console.log('💎 Blockchain Technology | ₿ Cryptocurrency | 🔗 Web3 Future');

// Enhanced QA card interactions
document.querySelectorAll('.qa-card').forEach((card, index) => {
    // Add delay for staggered animation
    card.style.transitionDelay = `${index * 0.1}s`;
    
    // Add click functionality for mobile
    card.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            this.classList.toggle('active');
            const answer = this.querySelector('.answer');
            if (this.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                answer.style.opacity = '1';
                answer.style.padding = '1rem';
            } else {
                answer.style.maxHeight = '0';
                answer.style.opacity = '0';
                answer.style.padding = '0 1.5rem';
            }
        }
    });
});

// Add floating animation to QA cards
function addFloatingAnimation() {
    document.querySelectorAll('.qa-card').forEach((card, index) => {
        card.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
    });
}

// Initialize animations
window.addEventListener('load', () => {
    addFloatingAnimation();
});

// Add CSS for floating animation
const qaStyle = document.createElement('style');
qaStyle.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-5px); }
    }
    
    .qa-card {
        animation: float 3s ease-in-out infinite;
    }
    
    /* Mobile active state */
    .qa-card.active {
        border-color: var(--primary);
        box-shadow: 0 10px 30px rgba(0, 255, 136, 0.2);
    }
    
    .qa-card.active .question {
        background: rgba(0, 255, 136, 0.1);
        color: var(--primary);
    }
`;
document.head.appendChild(qaStyle);

console.log('🎓 Interactive Learn Section Activated!');
console.log('💡 Hover over questions to reveal crypto knowledge!');
console.log('📱 Mobile-friendly click interactions added!');


// Crypto data with detailed information
const cryptoData = {
    btc: {
        icon: '₿',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: '$42,158.30',
        launchDate: '2009-yil 3-yanvar',
        creator: 'Satoshi Nakamoto',
        country: 'Global (Anonim)',
        maxSupply: '21,000,000 BTC',
        algorithm: 'SHA-256',
        consensus: 'Ish Dalili (PoW)',
        blockTime: '10 daqiqa',
        history: [
            { year: '2008', event: 'Satoshi Nakamoto tomonidan oq kitob nashr etildi' },
            { year: '2009', event: 'Birinchi blok (Genesis Block) qazib olindi' },
            { year: '2010', event: 'Birinchi real tovar sotib olindi (2 pizza)' },
            { year: '2017', event: 'Birinchi marta $20,000 dan oshdi' }
        ],
        facts: [
            '🌍 Birinchi kriptovalyuta',
            '🔐 Ismi "bit" (kompyuter) va "coin" (tanga) so\'zlaridan',
            '💰 21 million cheklangan taklif',
            '🎯 "Raqamli oltin" sifatida tanilgan'
        ]
    },
    eth: {
        icon: '⟠',
        name: 'Ethereum',
        symbol: 'ETH',
        price: '$2,534.67',
        launchDate: '2015-yil 30-iyul',
        creator: 'Vitalik Buterin',
        country: 'Shveytsariya',
        maxSupply: 'Cheklanmagan',
        algorithm: 'Ethash → Keccak',
        consensus: 'Ulash Dalili (PoS)',
        blockTime: '12-14 soniya',
        history: [
            { year: '2013', event: 'Vitalik Buterin tomonidan loyiha boshlangan' },
            { year: '2014', event: 'ICO orqali $18 million to\'plangan' },
            { year: '2015', event: 'Ethereum asosiy tarmog\'i ishga tushirilgan' },
            { year: '2022', event: 'Merge - PoS ga muvaffaqiyatli o\'tish' }
        ],
        facts: [
            '⚡ Aqlli shartnomalarni qo\'llab-quvvatlovchi birinchi platforma',
            '🌐 DeFi va NFTlar markazi',
            '🔧 Turing to\'liq dasturlash tillari',
            '🔄 2022-yilda PoS ga o\'tdi'
        ]
    },
    bnb: {
        icon: '⎔',
        name: 'BNB',
        symbol: 'BNB',
        price: '$312.45',
        launchDate: '2017-yil iyul',
        creator: 'Changpeng Zhao',
        country: 'Xitay',
        maxSupply: '200,000,000 BNB',
        algorithm: 'BEP-2 → BEP-20',
        consensus: 'Ulash Dalili (PoS)',
        blockTime: '3 soniya',
        history: [
            { year: '2017', event: 'Binance birjalasi asos solingan' },
            { year: '2017', event: 'BNB tokeni chiqarilgan' },
            { year: '2019', event: 'Binance Chain ishga tushirilgan' },
            { year: '2020', event: 'Binance Smart Chain chiqarilgan' }
        ],
        facts: [
            '💸 Binance birjasida to\'lovlarni kamaytiradi',
            '🔥 Har chorakda tokenlar yoqiladi',
            '🌉 Ikkala zanjirni qo\'llab-quvvatlaydi',
            '🚀 Tez o\'sishga erishdi'
        ]
    },
    ada: {
        icon: '₳',
        name: 'Cardano',
        symbol: 'ADA',
        price: '$0.52',
        launchDate: '2017-yil sentyabr',
        creator: 'Charles Hoskinson',
        country: 'Shveytsariya',
        maxSupply: '45,000,000,000 ADA',
        algorithm: 'Ouroboros',
        consensus: 'Ulash Dalili (PoS)',
        blockTime: '20 soniya',
        history: [
            { year: '2015', event: 'Cardano loyihasi boshlangan' },
            { year: '2017', event: 'ADA tokeni chiqarilgan' },
            { year: '2020', event: 'Shelley yangilanishi' },
            { year: '2021', event: 'Aqlli shartnomalar qo\'shildi' }
        ],
        facts: [
            '🔬 Ilmiy tadqiqotga asoslangan',
            '🌱 Barqaror va masshtablanuvchan',
            '🎯 Peer-review ilmiy jurnallar',
            '💚 Ekologik va energiya tejamkor'
        ]
    },
    sol: {
        icon: '◎',
        name: 'Solana',
        symbol: 'SOL',
        price: '$98.75',
        launchDate: '2020-yil mart',
        creator: 'Anatoly Yakovenko',
        country: 'AQSh',
        maxSupply: '489,000,000 SOL',
        algorithm: 'Proof of History',
        consensus: 'Ulash Dalili (PoS)',
        blockTime: '400 ms',
        history: [
            { year: '2017', event: 'Solana laboratoriyasi asos solingan' },
            { year: '2020', event: 'Asosiy tarmoq ishga tushirilgan' },
            { year: '2021', event: 'Tez o\'sish davri' },
            { year: '2022', event: 'NFT bozori kengaydi' }
        ],
        facts: [
            '⚡ Sekundiga 65,000 tranzaksiya',
            '🕒 Proof of History innovatsiyasi',
            '🎨 NFT va GameFi markazi',
            '💨 Dunyodagi eng tez blokcheynlardan biri'
        ]
    },
    xrp: {
        icon: '✕',
        name: 'XRP',
        symbol: 'XRP',
        price: '$0.62',
        launchDate: '2012-yil',
        creator: 'Ripple Labs',
        country: 'AQSh',
        maxSupply: '100,000,000,000 XRP',
        algorithm: 'XRP Ledger Consensus',
        consensus: 'Kelishuv Protokoli',
        blockTime: '3-5 soniya',
        history: [
            { year: '2012', event: 'Ripple kompaniyasi asos solingan' },
            { year: '2013', event: 'XRP tokeni yaratilgan' },
            { year: '2017', event: 'Ko\'plab bank sherikliklari' },
            { year: '2020', event: 'SEC bilan huquqiy kurash' }
        ],
        facts: [
            '🏦 Banklar va moliya institutlari uchun',
            '💸 Chegaralararo to\'lovlar',
            '⚡ An\'anaviy SWIFTdan tezroq',
            '🌍 40+ mamlakatda faol'
        ]
    }
};

// Modal functionality
const modal = document.getElementById('cryptoModal');
const closeBtn = document.querySelector('.modal-close');

// Open modal when crypto card is clicked
document.querySelectorAll('.crypto-card').forEach(card => {
    card.addEventListener('click', function() {
        const cryptoType = Array.from(this.classList).find(cls => 
            ['btc', 'eth', 'bnb', 'ada', 'sol', 'xrp'].includes(cls)
        );
        if (cryptoType) {
            openCryptoModal(cryptoType);
        }
    });
});

// Open modal when orbit crypto is clicked
document.querySelectorAll('.orbit-crypto').forEach(orbitCrypto => {
    orbitCrypto.addEventListener('click', function() {
        const cryptoType = this.getAttribute('data-crypto');
        openCryptoModal(cryptoType);
    });
});

function openCryptoModal(cryptoType) {
    const data = cryptoData[cryptoType];
    
    if (!data) return;
    
    // Update modal content
    document.getElementById('modalIcon').textContent = data.icon;
    document.getElementById('modalTitle').textContent = data.name;
    document.getElementById('modalSymbol').textContent = data.symbol;
    document.getElementById('detailDate').textContent = data.launchDate;
    document.getElementById('detailCreator').textContent = data.creator;
    document.getElementById('detailCountry').textContent = data.country;
    document.getElementById('detailPrice').textContent = data.price;
    document.getElementById('techSupply').textContent = data.maxSupply;
    document.getElementById('techAlgo').textContent = data.algorithm;
    document.getElementById('techConsensus').textContent = data.consensus;
    document.getElementById('techBlockTime').textContent = data.blockTime;
    
    // Update history timeline
    const timeline = document.getElementById('historyTimeline');
    timeline.innerHTML = data.history.map(item => `
        <div class="timeline-item">
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-content">${item.event}</div>
        </div>
    `).join('');
    
    // Update facts list
    const facts = document.getElementById('factsList');
    facts.innerHTML = data.facts.map(fact => `
        <div class="fact-item">
            <div class="fact-icon">💡</div>
            <div class="fact-text">${fact}</div>
        </div>
    `).join('');
    
    // Show modal with animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', function(e) {
    if (e.target === modal || e.target.classList.contains('modal-backdrop')) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

console.log('🚀 3D Crypto Modal System Loaded!');
console.log('💫 Click any crypto to see detailed information in orbit view!');
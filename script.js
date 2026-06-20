/* ============================================
   NEBULA MUSIC PLAYER - With Dynamic Themes
============================================ */

// ============================================
// DOM REFS
// ============================================

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const audio = new Audio();
const playBtn = $('#playBtn');
const prevBtn = $('#prevBtn');
const nextBtn = $('#nextBtn');
const shuffleBtn = $('#shuffleBtn');
const repeatBtn = $('#repeatBtn');
const favoriteBtn = $('#favoriteBtn');
const volumeBtn = $('#volumeBtn');
const volumeSlider = $('#volumeSlider');
const progressBar = $('#progressBar');
const progressFill = $('#progressFill');
const progressHandle = $('#progressHandle');
const currentTime = $('#currentTime');
const totalTime = $('#totalTime');
const songTitle = $('#songTitle');
const artistName = $('#artistName');
const songGenre = $('#songGenre');
const albumArt = $('#albumArt');
const albumGlow = $('#albumGlow');
const playlistItems = $('#playlistItems');
const playlistToggle = $('#playlistToggle');
const playlistPanel = $('#playlistPanel');
const closePlaylist = $('#closePlaylist');
const themeToggle = $('#themeToggle');
const toast = $('#toast');
const toastMsg = $('#toastMsg');
const playlistBadge = $('#playlistBadge');
const playlistMenu = $('#playlistMenu');
const likedList = $('#likedList');
const likedCount = $('#likedCount');
const exploreGrid = $('#exploreGrid');
const dynamicBg = $('#dynamicBg');
const bgLayers = document.querySelectorAll('.bg-layer');
const pageTitle = $('#pageTitle');
const navLinks = document.querySelectorAll('.nav-links a');
const pages = {
    home: $('#homePage'),
    liked: $('#likedPage'),
    explore: $('#explorePage')
};
const dateTime = $('#dateTime');

// ============================================
// SONG DATA WITH THEME COLORS
// ============================================

const songData = [
    {
        id: 1,
        title: "Dreams",
        artist: "Bensound",
        genre: "Ambient",
        duration: "3:45",
        cover: "https://picsum.photos/seed/dreams/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        colors: ['#4f46e5', '#7c3aed', '#6d28d9', '#5b21b6', '#818cf8']
    },
    {
        id: 2,
        title: "Neon Lights",
        artist: "Stellar Beats",
        genre: "Electronic",
        duration: "4:12",
        cover: "https://picsum.photos/seed/neon/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        colors: ['#db2777', '#f472b6', '#9d174d', '#be185d', '#ec4899']
    },
    {
        id: 3,
        title: "Ocean Waves",
        artist: "Luna Dreams",
        genre: "Chillout",
        duration: "3:58",
        cover: "https://picsum.photos/seed/ocean/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        colors: ['#059669', '#3b82f6', '#0d9488', '#0284c7', '#34d399']
    },
    {
        id: 4,
        title: "Cosmic Journey",
        artist: "Galaxy Sound",
        genre: "Rock",
        duration: "5:20",
        cover: "https://picsum.photos/seed/cosmic/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        colors: ['#d97706', '#dc2626', '#92400e', '#b91c1c', '#f59e0b']
    },
    {
        id: 5,
        title: "Golden Sunset",
        artist: "Harmony Flow",
        genre: "Acoustic",
        duration: "4:05",
        cover: "https://picsum.photos/seed/sunset/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        colors: ['#ea580c', '#fb923c', '#9a3412', '#c2410c', '#fbbf24']
    },
    {
        id: 6,
        title: "Midnight City",
        artist: "Urban Beats",
        genre: "Jazz",
        duration: "4:30",
        cover: "https://picsum.photos/seed/midnight/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        colors: ['#7c3aed', '#6d28d9', '#5b21b6', '#4f46e5', '#8b5cf6']
    },
    {
        id: 7,
        title: "Tropical Vibes",
        artist: "Sunset Band",
        genre: "Reggae",
        duration: "3:50",
        cover: "https://picsum.photos/seed/tropical/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        colors: ['#059669', '#34d399', '#0d9488', '#10b981', '#6ee7b7']
    },
    {
        id: 8,
        title: "Mountain Dreams",
        artist: "Nature Sounds",
        genre: "Folk",
        duration: "4:15",
        cover: "https://picsum.photos/seed/mountain/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        colors: ['#d97706', '#f59e0b', '#92400e', '#b45309', '#fbbf24']
    },
    {
        id: 9,
        title: "Starlight",
        artist: "Cosmic Waves",
        genre: "Ambient",
        duration: "4:45",
        cover: "https://picsum.photos/seed/starlight/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        colors: ['#4f46e5', '#818cf8', '#6d28d9', '#8b5cf6', '#a78bfa']
    },
    {
        id: 10,
        title: "Urban Flow",
        artist: "City Beats",
        genre: "Electronic",
        duration: "3:55",
        cover: "https://picsum.photos/seed/urban/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        colors: ['#db2777', '#f472b6', '#be185d', '#ec4899', '#f9a8d4']
    }
];

// ============================================
// STATE
// ============================================

const state = {
    currentIndex: 0,
    isPlaying: false,
    isShuffled: false,
    isRepeating: false,
    isFavorite: false,
    volume: 80,
    isDarkMode: false,
    progressInterval: null,
    playlist: [],
    favorites: new Set(),
    currentPage: 'home'
};

// ============================================
// INIT
// ============================================

function init() {
    state.playlist = [...songData];
    loadData();
    renderPlaylist();
    renderPlaylistMenu();
    renderExplore();
    loadSong(0);
    setupEvents();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    console.log('🎵 Nebula Music Player Ready!');
    console.log(`📀 ${state.playlist.length} songs loaded`);
}

// ============================================
// UPDATE DATE/TIME
// ============================================

function updateDateTime() {
    const now = new Date();
    const options = { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateTime.textContent = now.toLocaleDateString('en-GB', options).replace(/\//g, '-');
}

// ============================================
// LIKED SONGS HELPERS
// ============================================

function getLikedIds() {
    try {
        const liked = localStorage.getItem('likedSongs');
        return liked ? JSON.parse(liked) : [];
    } catch { return []; }
}

function saveLikedIds(ids) {
    localStorage.setItem('likedSongs', JSON.stringify(ids));
}

function toggleLike(songId) {
    const liked = getLikedIds();
    const index = liked.indexOf(songId);
    if (index > -1) liked.splice(index, 1);
    else liked.push(songId);
    saveLikedIds(liked);
    return liked;
}

function isLiked(songId) {
    return getLikedIds().includes(songId);
}

function getLikedSongs() {
    const likedIds = getLikedIds();
    return state.playlist.filter(song => likedIds.includes(song.id));
}

// ============================================
// LOAD SONG - With Dynamic Theme
// ============================================

function loadSong(index) {
    const song = state.playlist[index];
    if (!song) return;
    
    audio.src = song.audio;
    audio.load();
    audio.volume = state.volume / 100;
    
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    songGenre.textContent = song.genre;
    albumArt.src = song.cover;
    
    // Apply dynamic theme colors
    applyThemeColors(song.colors);
    
    state.isFavorite = isLiked(song.id);
    updateFavorite();
    
    document.querySelectorAll('.playlist-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });
    document.querySelectorAll('.playlist-section ul li').forEach((el, i) => {
        el.classList.toggle('active', i === index);
    });
    
    progressFill.style.width = '0%';
    progressHandle.style.left = '0%';
    currentTime.textContent = '0:00';
    totalTime.textContent = song.duration;
    
    localStorage.setItem('lastPlayed', index);
}

// ============================================
// APPLY THEME COLORS - Dynamic Background
// ============================================

function applyThemeColors(colors) {
    if (!colors || colors.length < 3) return;
    
    // Update background layers with song colors
    bgLayers.forEach((layer, i) => {
        if (i < colors.length) {
            const color = colors[i % colors.length];
            layer.style.background = `radial-gradient(circle, ${color}, transparent)`;
            layer.style.opacity = '0.3';
        }
    });
    
    // Update accent colors
    const root = document.documentElement;
    const primaryColor = colors[0];
    const secondaryColor = colors[1] || colors[0];
    root.style.setProperty('--accent', primaryColor);
    root.style.setProperty('--accent-hover', secondaryColor);
    root.style.setProperty('--glow-color', `${primaryColor}66`);
    
    // Update progress fill
    document.querySelector('.progress-fill').style.background = 
        `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`;
    
    // Update play button
    document.querySelector('.play-btn').style.background = 
        `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`;
    document.querySelector('.play-btn').style.boxShadow = `0 4px 30px ${primaryColor}66`;
    
    // Update album glow
    albumGlow.style.background = `radial-gradient(circle, ${primaryColor}, ${secondaryColor})`;
    
    // Update genre badge
    document.querySelector('.genre-badge').style.background = primaryColor;
    document.querySelector('.genre-badge').style.boxShadow = `0 0 30px ${primaryColor}66`;
    
    // Update badge
    document.querySelector('.badge').style.background = primaryColor;
    
    // Update playlist active items
    const style = document.createElement('style');
    style.id = 'dynamic-theme-style';
    const oldStyle = document.getElementById('dynamic-theme-style');
    if (oldStyle) oldStyle.remove();
    style.id = 'dynamic-theme-style';
    style.textContent = `
        .playlist-item.active {
            background: ${primaryColor} !important;
            border-color: ${primaryColor} !important;
        }
        .playlist-section ul li.active {
            background: ${primaryColor} !important;
        }
        .progress-handle {
            background: ${primaryColor} !important;
            box-shadow: 0 2px 12px ${primaryColor}66 !important;
        }
        .volume-slider::-webkit-slider-thumb {
            background: ${primaryColor} !important;
        }
        .volume-slider::-moz-range-thumb {
            background: ${primaryColor} !important;
        }
        .nav-links a.active {
            background: ${primaryColor}44 !important;
            box-shadow: 0 0 30px ${primaryColor}66 !important;
        }
        ::-webkit-scrollbar-thumb {
            background: ${primaryColor} !important;
        }
        .toast i {
            color: ${primaryColor} !important;
        }
        .ctrl-btn.active {
            color: ${primaryColor} !important;
            box-shadow: 0 0 30px ${primaryColor}66 !important;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// PLAY / PAUSE
// ============================================

function togglePlay() {
    if (state.isPlaying) pauseMusic();
    else playMusic();
}

function playMusic() {
    audio.play().catch(err => {
        audio.load();
        setTimeout(() => audio.play().catch(() => {}), 200);
    });
    state.isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    updateProgress();
}

function pauseMusic() {
    audio.pause();
    state.isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    clearInterval(state.progressInterval);
}

// ============================================
// NEXT / PREVIOUS
// ============================================

function nextSong() {
    if (state.isShuffled) {
        let rand;
        do {
            rand = Math.floor(Math.random() * state.playlist.length);
        } while (rand === state.currentIndex && state.playlist.length > 1);
        state.currentIndex = rand;
    } else {
        state.currentIndex = (state.currentIndex + 1) % state.playlist.length;
    }
    loadSong(state.currentIndex);
    if (state.isPlaying) playMusic();
}

function prevSong() {
    state.currentIndex = state.currentIndex > 0 ? state.currentIndex - 1 : state.playlist.length - 1;
    loadSong(state.currentIndex);
    if (state.isPlaying) playMusic();
}

// ============================================
// PROGRESS
// ============================================

function updateProgress() {
    clearInterval(state.progressInterval);
    if (state.isPlaying) {
        state.progressInterval = setInterval(() => {
            if (audio.duration) {
                const pct = (audio.currentTime / audio.duration) * 100;
                progressFill.style.width = pct + '%';
                progressHandle.style.left = pct + '%';
                currentTime.textContent = formatTime(audio.currentTime);
            }
        }, 200);
    }
}

function seekProgress(e) {
    const rect = progressBar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (audio.duration) {
        audio.currentTime = pct * audio.duration;
        progressFill.style.width = (pct * 100) + '%';
        progressHandle.style.left = (pct * 100) + '%';
        currentTime.textContent = formatTime(audio.currentTime);
    }
}

// ============================================
// VOLUME
// ============================================

function setVolume(val) {
    state.volume = Math.max(0, Math.min(100, val));
    audio.volume = state.volume / 100;
    volumeSlider.value = state.volume;
    localStorage.setItem('volume', state.volume);
    updateVolumeIcon();
}

function toggleMute() {
    if (audio.volume > 0) {
        audio.volume = 0;
        volumeSlider.value = 0;
        volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else {
        audio.volume = state.volume / 100;
        volumeSlider.value = state.volume;
        updateVolumeIcon();
    }
}

function updateVolumeIcon() {
    if (state.volume === 0) volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    else if (state.volume < 50) volumeBtn.innerHTML = '<i class="fas fa-volume-low"></i>';
    else volumeBtn.innerHTML = '<i class="fas fa-volume-high"></i>';
}

// ============================================
// FAVORITE
// ============================================

function toggleFavorite() {
    const song = state.playlist[state.currentIndex];
    if (!song) return;
    const liked = toggleLike(song.id);
    state.isFavorite = liked.includes(song.id);
    updateFavorite();
    renderPlaylist();
    renderPlaylistMenu();
    updateLikedPage();
    renderExplore();
    showToast(state.isFavorite ? '❤️ Added to Liked Songs' : 'Removed from Liked Songs');
}

function updateFavorite() {
    if (state.isFavorite) {
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
        favoriteBtn.classList.add('liked');
    } else {
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        favoriteBtn.classList.remove('liked');
    }
}

// ============================================
// SHUFFLE / REPEAT / THEME
// ============================================

function toggleShuffle() {
    state.isShuffled = !state.isShuffled;
    shuffleBtn.classList.toggle('active', state.isShuffled);
    showToast(state.isShuffled ? '🔀 Shuffle ON' : '🔀 Shuffle OFF');
}

function toggleRepeat() {
    state.isRepeating = !state.isRepeating;
    repeatBtn.classList.toggle('active', state.isRepeating);
    showToast(state.isRepeating ? '🔁 Repeat ON' : '🔁 Repeat OFF');
}

function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    document.documentElement.setAttribute('data-theme', state.isDarkMode ? 'light' : '');
    themeToggle.innerHTML = state.isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', state.isDarkMode ? 'light' : 'dark');
}

// ============================================
// NAVIGATION
// ============================================

function navigateTo(page) {
    Object.keys(pages).forEach(key => {
        pages[key].style.display = 'none';
        pages[key].classList.remove('active');
    });
    if (pages[page]) {
        pages[page].style.display = 'block';
        pages[page].classList.add('active');
    }
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) link.classList.add('active');
    });
    state.currentPage = page;
    pageTitle.textContent = page === 'home' ? 'Home' : page === 'liked' ? 'Liked Songs' : 'Explore';
    if (page === 'liked') updateLikedPage();
}

// ============================================
// LIKED SONGS PAGE
// ============================================

function updateLikedPage() {
    const likedSongs = getLikedSongs();
    if (likedSongs.length === 0) {
        likedList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart"></i>
                <h3>No liked songs yet</h3>
                <p>Heart your favorite songs and they'll appear here</p>
            </div>
        `;
        likedCount.textContent = '0 songs';
        return;
    }
    likedList.innerHTML = likedSongs.map(song => `
        <div class="liked-item" data-id="${song.id}">
            <img src="${song.cover}" alt="${song.title}" />
            <div class="item-info">
                <div class="item-title">${song.title}</div>
                <div class="item-artist">${song.artist}</div>
            </div>
            <div class="item-duration">${song.duration}</div>
            <button class="remove-like" data-id="${song.id}"><i class="fas fa-heart" style="color:#ef4444;"></i></button>
        </div>
    `).join('');
    likedCount.textContent = `${likedSongs.length} songs`;
    
    likedList.querySelectorAll('.liked-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('.remove-like')) return;
            const id = parseInt(item.dataset.id);
            const index = state.playlist.findIndex(s => s.id === id);
            if (index > -1) { state.currentIndex = index; loadSong(index); if (state.isPlaying) playMusic(); navigateTo('home'); }
        });
    });
    likedList.querySelectorAll('.remove-like').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const liked = getLikedIds().filter(l => l !== id);
            saveLikedIds(liked);
            updateLikedPage();
            renderPlaylist();
            renderPlaylistMenu();
            renderExplore();
            if (state.playlist[state.currentIndex]?.id === id) { state.isFavorite = false; updateFavorite(); }
            showToast('Removed from Liked Songs');
        });
    });
}

// ============================================
// EXPLORE
// ============================================

function renderExplore() {
    const likedIds = getLikedIds();
    exploreGrid.innerHTML = state.playlist.map(song => `
        <div class="explore-card" data-id="${song.id}">
            <img src="${song.cover}" alt="${song.title}" />
            <div class="card-title">${song.title}</div>
            <div class="card-artist">${song.artist}</div>
            <div style="margin-top:4px;font-size:12px;color:${likedIds.includes(song.id) ? '#ef4444' : 'var(--text-muted)'}">
                ${likedIds.includes(song.id) ? '❤️ Liked' : '♡'}
            </div>
        </div>
    `).join('');
    exploreGrid.querySelectorAll('.explore-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.id);
            const index = state.playlist.findIndex(s => s.id === id);
            if (index > -1) { state.currentIndex = index; loadSong(index); if (state.isPlaying) playMusic(); navigateTo('home'); }
        });
    });
}

// ============================================
// PLAYLIST UI
// ============================================

function renderPlaylist() {
    const likedIds = getLikedIds();
    playlistItems.innerHTML = state.playlist.map((song, i) => `
        <div class="playlist-item ${i === state.currentIndex ? 'active' : ''}" data-index="${i}">
            <img src="${song.cover}" alt="${song.title}" />
            <div class="item-info">
                <div class="item-title">${song.title}</div>
                <div class="item-artist">${song.artist}</div>
            </div>
            <div class="item-duration">${song.duration}</div>
            ${likedIds.includes(song.id) ? '<div class="item-fav"><i class="fas fa-heart"></i></div>' : ''}
        </div>
    `).join('');
    playlistBadge.textContent = state.playlist.length;
}

function renderPlaylistMenu() {
    const likedIds = getLikedIds();
    playlistMenu.innerHTML = state.playlist.map((song, i) => `
        <li class="${i === state.currentIndex ? 'active' : ''}" data-index="${i}">
            <span class="num">${String(i+1).padStart(2, '0')}</span>
            ${song.title}
            ${likedIds.includes(song.id) ? ' ❤️' : ''}
        </li>
    `).join('');
}

function togglePlaylist() {
    playlistPanel.classList.toggle('open');
}

// ============================================
// TOAST
// ============================================

let toastTimer = null;
function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============================================
// SAVE / LOAD
// ============================================

function loadData() {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
        state.isDarkMode = true;
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    const vol = localStorage.getItem('volume');
    if (vol !== null) {
        state.volume = parseInt(vol);
        volumeSlider.value = state.volume;
        audio.volume = state.volume / 100;
    }
    const last = localStorage.getItem('lastPlayed');
    if (last !== null && last < state.playlist.length) state.currentIndex = parseInt(last);
}

// ============================================
// HELPERS
// ============================================

function formatTime(secs) {
    if (!secs || isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function handleKeyboard(e) {
    if (e.key === ' ') { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowRight') { nextSong(); }
    else if (e.key === 'ArrowLeft') { prevSong(); }
    else if (e.key === 'm' || e.key === 'M') { toggleMute(); }
    else if (e.key === 'f' || e.key === 'F') { toggleFavorite(); }
    else if (e.key === 'h' || e.key === 'H') { togglePlaylist(); }
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEvents() {
    audio.addEventListener('loadedmetadata', () => { totalTime.textContent = formatTime(audio.duration); });
    audio.addEventListener('ended', () => {
        if (state.isRepeating) { audio.currentTime = 0; playMusic(); }
        else nextSong();
    });
    audio.addEventListener('error', () => { showToast('⚠️ Error loading audio'); });
    
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    favoriteBtn.addEventListener('click', toggleFavorite);
    themeToggle.addEventListener('click', toggleTheme);
    volumeSlider.addEventListener('input', e => setVolume(parseInt(e.target.value)));
    volumeBtn.addEventListener('click', toggleMute);
    progressBar.addEventListener('click', seekProgress);
    playlistToggle.addEventListener('click', togglePlaylist);
    closePlaylist.addEventListener('click', togglePlaylist);
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) navigateTo(page);
        });
    });
    
    playlistItems.addEventListener('click', (e) => {
        const item = e.target.closest('.playlist-item');
        if (item) {
            const idx = parseInt(item.dataset.index);
            if (!isNaN(idx)) { state.currentIndex = idx; loadSong(idx); if (state.isPlaying) playMusic(); togglePlaylist(); }
        }
    });
    
    playlistMenu.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (li) {
            const idx = parseInt(li.dataset.index);
            if (!isNaN(idx)) { state.currentIndex = idx; loadSong(idx); if (state.isPlaying) playMusic(); }
        }
    });
    
    document.addEventListener('keydown', handleKeyboard);
    document.addEventListener('click', (e) => {
        if (playlistPanel.classList.contains('open')) {
            if (!playlistPanel.contains(e.target) && !playlistToggle.contains(e.target)) {
                togglePlaylist();
            }
        }
    });
    
    updateVolumeIcon();
}

// ============================================
// START
// ============================================

document.addEventListener('DOMContentLoaded', init);
console.log('🎵 Nebula Music Player - Premium Edition');
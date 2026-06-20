// ============================================
// PLAYLIST DATA - Complete Song Collection
// ============================================

const playlistData = [
    {
        id: 1,
        title: "Dreams",
        artist: "Bensound",
        genre: "Ambient",
        duration: "3:45",
        cover: "https://picsum.photos/seed/dreams/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        liked: false
    },
    {
        id: 2,
        title: "Neon Lights",
        artist: "Stellar Beats",
        genre: "Electronic",
        duration: "4:12",
        cover: "https://picsum.photos/seed/neon/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        liked: false
    },
    {
        id: 3,
        title: "Ocean Waves",
        artist: "Luna Dreams",
        genre: "Chillout",
        duration: "3:58",
        cover: "https://picsum.photos/seed/ocean/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        liked: false
    },
    {
        id: 4,
        title: "Cosmic Journey",
        artist: "Galaxy Sound",
        genre: "Rock",
        duration: "5:20",
        cover: "https://picsum.photos/seed/cosmic/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        liked: false
    },
    {
        id: 5,
        title: "Golden Sunset",
        artist: "Harmony Flow",
        genre: "Acoustic",
        duration: "4:05",
        cover: "https://picsum.photos/seed/sunset/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        liked: false
    },
    {
        id: 6,
        title: "Midnight City",
        artist: "Urban Beats",
        genre: "Jazz",
        duration: "4:30",
        cover: "https://picsum.photos/seed/midnight/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        liked: false
    },
    {
        id: 7,
        title: "Tropical Vibes",
        artist: "Sunset Band",
        genre: "Reggae",
        duration: "3:50",
        cover: "https://picsum.photos/seed/tropical/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        liked: false
    },
    {
        id: 8,
        title: "Mountain Dreams",
        artist: "Nature Sounds",
        genre: "Folk",
        duration: "4:15",
        cover: "https://picsum.photos/seed/mountain/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        liked: false
    },
    {
        id: 9,
        title: "Starlight",
        artist: "Cosmic Waves",
        genre: "Ambient",
        duration: "4:45",
        cover: "https://picsum.photos/seed/starlight/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        liked: false
    },
    {
        id: 10,
        title: "Urban Flow",
        artist: "City Beats",
        genre: "Electronic",
        duration: "3:55",
        cover: "https://picsum.photos/seed/urban/400/400",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        liked: false
    }
];

// ============================================
// LIKED SONGS STORAGE
// ============================================

// Get liked songs from localStorage
function getLikedSongs() {
    try {
        const liked = localStorage.getItem('likedSongs');
        return liked ? JSON.parse(liked) : [];
    } catch {
        return [];
    }
}

// Save liked songs to localStorage
function saveLikedSongs(likedIds) {
    localStorage.setItem('likedSongs', JSON.stringify(likedIds));
}

// Toggle like status
function toggleLike(songId) {
    const liked = getLikedSongs();
    const index = liked.indexOf(songId);
    if (index > -1) {
        liked.splice(index, 1);
    } else {
        liked.push(songId);
    }
    saveLikedSongs(liked);
    return liked;
}

// Check if song is liked
function isLiked(songId) {
    const liked = getLikedSongs();
    return liked.includes(songId);
}

// Get liked songs data
function getLikedSongsData() {
    const likedIds = getLikedSongs();
    return playlistData.filter(song => likedIds.includes(song.id));
}

// ============================================
// GENRE COLORS FOR UI THEMING
// ============================================

const genreColors = {
    'Ambient': ['#4f46e5', '#7c3aed', '#6d28d9'],
    'Electronic': ['#db2777', '#f472b6', '#9d174d'],
    'Chillout': ['#059669', '#3b82f6', '#0d9488'],
    'Rock': ['#d97706', '#dc2626', '#92400e'],
    'Acoustic': ['#ea580c', '#fb923c', '#9a3412'],
    'Jazz': ['#7c3aed', '#6d28d9', '#5b21b6'],
    'Reggae': ['#059669', '#34d399', '#0d9488'],
    'Folk': ['#d97706', '#f59e0b', '#92400e']
};

// ============================================
// EXPORT
// ============================================

if (typeof window !== 'undefined') {
    window.playlistData = playlistData;
    window.genreColors = genreColors;
    window.getLikedSongs = getLikedSongs;
    window.saveLikedSongs = saveLikedSongs;
    window.toggleLike = toggleLike;
    window.isLiked = isLiked;
    window.getLikedSongsData = getLikedSongsData;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        playlistData, 
        genreColors, 
        getLikedSongs, 
        saveLikedSongs, 
        toggleLike, 
        isLiked,
        getLikedSongsData 
    };
}

console.log('🎵 Playlist loaded successfully!');
console.log(`📀 ${playlistData.length} songs available`);
console.log(`❤️ ${getLikedSongs().length} liked songs`);
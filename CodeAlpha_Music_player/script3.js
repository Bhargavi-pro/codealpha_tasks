const songs = [
{
    title: "Singari Chinnadana",
    artist: "Sai Abhyankkar",
    src: "1.Singari (Telugu).mp3"
},
{
    title: "Samayama",
    artist: "Anurag Kulkarni & Sithara Krishnakumar",
    src: "2.Samayama.mp3"
},
{
    title: "Life Of Ram",
    artist: "Pradeep Kumar",
    src: "3.Life-of-Ram-song.mp3"
}
];


const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const duration = document.getElementById("duration");
const currentTime = document.getElementById("current-time");
const playlist = document.getElementById("playlist");

let songIndex = 0;

function loadSong(index){

    audio.src = songs[index].src;
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
}

loadSong(songIndex);

function playSong(){
    audio.play();
    playBtn.textContent = "⏸";
}

function pauseSong(){
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click",()=>{

    if(audio.paused){
        playSong();
    }
    else{
        pauseSong();
    }
});

nextBtn.addEventListener("click",()=>{

    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
});

prevBtn.addEventListener("click",()=>{

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();
});

audio.addEventListener("timeupdate",()=>{

    progress.value =
    (audio.currentTime / audio.duration) * 100 || 0;

    currentTime.textContent =
    formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata",()=>{

    duration.textContent =
    formatTime(audio.duration);
});

progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value / 100) * audio.duration;
});

volume.addEventListener("input",()=>{

    audio.volume = volume.value;
});

function formatTime(time){

    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    return `${minutes}:${seconds}`;
}

audio.addEventListener("ended",()=>{

    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
});

songs.forEach((song,index)=>{

    const li = document.createElement("li");

    li.textContent =
    `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        songIndex = index;
        loadSong(songIndex);
        playSong();
    });

    playlist.appendChild(li);
});
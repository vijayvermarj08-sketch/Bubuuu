function playMusic() {
    const music = document.getElementById("bgm");
    music.play().catch(err => {
        console.log(err);
        alert("Music couldn't play. Please make sure tujh_bin.mp3 is uploaded correctly.");
    });
}
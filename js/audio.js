const AUDIO_FILES = {
  loading:  "audio/loading.mpeg",
  memories: "audio/memories.mpeg",
  final:    "audio/final.mpeg",
  timeout:  "audio/timeout.mpeg",
  threat1:  "audio/threat1.mpeg",
  threat2:  "audio/threat2.mpeg"
};

const AudioMgr = {
  tracks: {},
  unlocked: false,

  preload() {
    Object.entries(AUDIO_FILES).forEach(([name, path]) => {
      const a = new Audio(path);
      a.preload = "auto";
      a.addEventListener("error", () => {
        console.warn("ملف صوت مش موجود:", path);
      });
      this.tracks[name] = a;
    });
  },

 unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    const tmp = new Audio();
    tmp.play().catch(() => {});
  },


  play(name, loop = false) {
    const a = this.tracks[name];
    if (!a) { console.warn("مفيش ملف:", name); return; }
    this.stopAll();
    a.loop = loop;
    a.currentTime = 0;
    a.volume = 1;
    a.play().catch(err => console.warn("مش قادر يشغّل:", name, err));
  },

  stop(name) {
    const a = this.tracks[name];
    if (a) { a.pause(); a.currentTime = 0; }
  },

  stopAll() {
    Object.values(this.tracks).forEach(a => { a.pause(); a.currentTime = 0; });
  }
};

AudioMgr.preload();
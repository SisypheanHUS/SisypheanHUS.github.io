/* Background music: "Đôi Bờ" (KraziNoyze ft. BlakRay, DSK) streamed through the SoundCloud widget,
   so no audio file lives in this repo. Browsers refuse sound before the visitor interacts, so it starts
   on the first click. Turning it off is remembered for the next visit. */

(() => {
  const TRACK = 'https://soundcloud.com/tr-nh-tr-n-quang-th-ng/doi-bo-krazinoyze-ft-blakray-dsk';
  const KEY = 'music-off';
  const box = document.getElementById('music');
  const button = box.querySelector('button');
  // localStorage throws when the visitor blocks site data; the music then just forgets.
  const isOff = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
  const setOff = (off) => { try { off ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch {} };

  const frame = document.createElement('iframe');
  frame.allow = 'autoplay; encrypted-media';
  frame.title = 'SoundCloud player';
  frame.tabIndex = -1;
  frame.src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(TRACK)}&auto_play=false`;

  const api = document.createElement('script');
  api.src = 'https://w.soundcloud.com/player/api.js';
  api.onload = () => {
    box.append(frame);
    const widget = SC.Widget(frame);
    let playing = false;
    const show = (on) => {
      playing = on;
      box.classList.toggle('playing', on);
      button.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
    };

    widget.bind(SC.Widget.Events.READY, () => {
      widget.setVolume(60);
      box.hidden = false;
      button.addEventListener('click', () => {
        setOff(playing);
        playing ? widget.pause() : widget.play();
      });
      // First click anywhere, except on links that leave the site and on the music box itself.
      const start = (e) => {
        if (e.target.closest('#music, a[target="_blank"], a[href^="mailto:"]')) return;
        document.removeEventListener('click', start, true);
        if (!isOff() && !playing) widget.play();
      };
      document.addEventListener('click', start, true);
    });
    widget.bind(SC.Widget.Events.PLAY, () => show(true));
    widget.bind(SC.Widget.Events.PAUSE, () => show(false));
    widget.bind(SC.Widget.Events.FINISH, () => show(false));
  };
  document.head.append(api);
})();

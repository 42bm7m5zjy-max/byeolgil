"""Run python tests/music.py with Playwright and Chromium installed."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Measure the actual mixed output, including fades, in a fresh browser profile.
PROBE = """
const play = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function () {
  window.player = this;
  return play.call(this);
};
window.AudioContext = class extends AudioContext {
  constructor() {
    super();
    window.meter = this.createAnalyser();
    meter.connect(this.destination);
  }
  createGain() {
    const gain = super.createGain(), connect = gain.connect.bind(gain);
    gain.connect = node => connect(node === this.destination ? meter : node);
    return gain;
  }
};
window.signal = () => {
  if (!window.meter) return 0;
  const samples = new Float32Array(meter.fftSize);
  meter.getFloatTimeDomainData(samples);
  return Math.max(...samples.map(Math.abs));
};
"""


def verify(browser, url, touch):
    page = browser.new_page(has_touch=touch, is_mobile=touch, viewport=(
        {"width": 390, "height": 844} if touch else {"width": 1280, "height": 720}))
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script(PROBE)
    if touch:
        # Simulate a browser with audio session support and device-only volume.
        page.add_init_script("""
            Object.defineProperty(navigator,'audioSession',{value:{type:'auto'}});
            Object.defineProperty(HTMLMediaElement.prototype,'volume',{
                get(){return 1}, set(){throw new Error('hardware volume')}
            });
        """)
    page.set_default_timeout(10000)
    page.goto(url)
    ev, wait = page.evaluate, page.wait_for_function

    def click(name):
        el = page.locator(f'[data-a="{name}"]:visible').last
        el.tap() if touch else el.click()

    def playing():
        wait("signal() > 0.001")

    def media_playing(file):
        wait("""file => window.player && !player.paused && player.loop &&
            player.volume > 0 && player.currentSrc.endsWith(file) && player.currentTime > 0.1""",
             arg=file)

    assert ev("document.querySelector('[data-a=sound]').title") == "음악 시작"
    click("sound")
    playing()
    if touch:
        assert ev("navigator.audioSession.type==='playback'")
    click("sound")
    wait("signal() === 0")
    if touch:
        assert ev("navigator.audioSession.type==='auto'")
    page.reload()
    click("album")
    assert ev("!audible && !window.meter")
    click("listen")
    playing()
    click("close")
    page.wait_for_timeout(600)
    playing()
    assert ev("load('bgm') === true")

    ev("write('byeolgil-music-volume',0)")
    page.reload()
    click("sound")
    playing()
    assert ev("load('byeolgil-music-volume') === 60")
    ev("window.dispatchEvent(new Event('pagehide'))")
    wait("signal() === 0")
    if touch:
        assert ev("navigator.audioSession.type==='auto'")
    ev("window.dispatchEvent(new Event('pageshow'))")
    playing()
    if touch:
        assert ev("navigator.audioSession.type==='playback'")
    ev("ctx.suspend()")
    click("sound")
    playing()

    click("album")
    click("playerMode")
    media_playing("journey.mp3")
    click("song:n2")
    media_playing("n2.mp3")
    click("close")
    media_playing("journey.mp3")
    page.reload()
    click("new")
    click("begin")
    click("skip")
    media_playing("f0.mp3")
    page.reload()
    click("continue")
    media_playing("f0.mp3")
    assert ev("p.level===1 && mode==='roam'")
    page.keyboard.down("ArrowUp")
    wait("roam.near?.kind==='beast'")
    page.keyboard.up("ArrowUp")
    page.keyboard.press("Space")
    media_playing("b0.mp3")
    click("sound")
    wait("player.paused")

    # Automatic recovery must not persist a temporary failure as a preference.
    ev("write('byeolgil-music-direct',false);write('bgm',true)")
    page.reload()
    ev("AudioContext.prototype.decodeAudioData=()=>Promise.reject(Error('test'));0")
    click("sound")
    media_playing("journey.mp3")
    assert ev("!load('byeolgil-music-direct')")
    page.reload()
    page.route("**/journey.mp3", lambda route: route.abort())
    click("sound")
    wait("document.querySelector('[data-a=sound]').title === '다시 재생'")
    page.unroute("**/journey.mp3")
    click("sound")
    media_playing("journey.mp3")
    assert not errors, errors
    print("PASS", "touch" if touch else "desktop")
    page.close()


if __name__ == "__main__":
    handler = partial(StaticFiles, directory=str(Path(__file__).resolve().parents[1]))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        try:
            for touch in (False, True):
                verify(browser, f"http://127.0.0.1:{server.server_port}/", touch)
        finally:
            browser.close()
            server.shutdown()

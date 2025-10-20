import { useEffect, useRef } from "react";
import "./index.css";

export default function Parallax() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const els = root.querySelectorAll(".parallax");

    let xValue = 0, yValue = 0, scrollYValue = window.scrollY;

    const apply = () => {
      els.forEach((el) => {
        const speedx = parseFloat(el.dataset.speedx || 0);
        const speedy = parseFloat(el.dataset.speedy || 0);
        const speedscroll = parseFloat(el.dataset.speedscroll || 0.15);
        const tx = -xValue * speedx;
        const ty = yValue * speedy + scrollYValue * speedscroll;
        el.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px))`;
      });
    };

    const onMove = (e) => {
      xValue = e.clientX - window.innerWidth / 2;
      yValue = e.clientY - window.innerHeight / 2;
      apply();
    };

    const onScroll = () => {
      scrollYValue = window.scrollY;
      apply();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    apply();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header>
        <nav>
          <img src="/img/logo.png" alt="Soléa" className="logo" />
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li className="search"><a href="#"><i className="fa-solid fa-magnifying-glass" /></a></li>
            <li className="hamburger"><a href="#"><div className="bar" /></a></li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="vignette" ref={ref}>
          {/* hero layers (add data-speedscroll for scroll depth) */}
          <img src="/img/background.png" data-speedx="0.3" data-speedy="0.38" data-speedscroll="0.12" className="parallax bg-img" />
          <img src="/img/fog_7.png"      data-speedx="0.27" data-speedy="0.32" data-speedscroll="0.12" className="parallax fog-7" />
          <img src="/img/mountain_10.png"data-speedx="0.195"data-speedy="0.305"data-speedscroll="0.11" className="parallax mountain-10" />
          <img src="/img/fog_6.png"      data-speedx="0.25" data-speedy="0.28" data-speedscroll="0.11" className="parallax fog-6" />
          <img src="/img/mountain_9.png" data-speedx="0.125"data-speedy="0.155"data-speedscroll="0.10" className="parallax mountain-9" />
          <img src="/img/mountain_8.png" data-speedx="0.1"  data-speedy="0.11" data-speedscroll="0.10" className="parallax mountain-8" />
          <img src="/img/fog_5.png"      data-speedx="0.16" data-speedy="0.105"data-speedscroll="0.10" className="parallax fog-5" />
          <img src="/img/mountain_7.png" data-speedx="0.1"  data-speedy="0.1"  data-speedscroll="0.09" className="parallax mountain-7" />

          <div className="text parallax" data-speedx="0.07" data-speedy="0.07" data-speedscroll="0.08">
            <h2>China</h2>
            <h1>Zhangjiajie</h1>
          </div>

          <img src="/img/mountain_6.png" data-speedx="0.065"data-speedy="0.05" data-speedscroll="0.08" className="parallax mountain-6" />
          <img src="/img/fog_4.png"      data-speedx="0.135"data-speedy="0.32" data-speedscroll="0.09" className="parallax fog-4" />
          <img src="/img/mountain_5.png" data-speedx="0.08" data-speedy="0.08" data-speedscroll="0.08" className="parallax mountain-5" />
          <img src="/img/fog_3.png"      data-speedx="0.11" data-speedy="0.018"data-speedscroll="0.08" className="parallax fog-3" />
          <img src="/img/mountain_4.png" data-speedx="0.059"data-speedy="0.024"data-speedscroll="0.07" className="parallax mountain-4" />
          <img src="/img/mountain_3.png" data-speedx="0.04" data-speedy="0.018"data-speedscroll="0.07" className="parallax mountain-3" />
          <img src="/img/fog_2.png"      data-speedx="0.15" data-speedy="0.0115"data-speedscroll="0.06" className="parallax fog-2" />
          <img src="/img/mountain_2.png" data-speedx="0.0235"data-speedy="0.013"data-speedscroll="0.06" className="parallax mountain-2" />
          <img src="/img/mountain_2.png" data-speedx="0.027"data-speedy="0.018" data-speedscroll="0.06" className="parallax mountain-2-2" />
          <img src="/img/mountain_1.png" data-speedx="0.027"data-speedy="0.018" data-speedscroll="0.05" className="parallax mountain-1" />
          <img src="/img/sun_rays.png" className="sun-rays hide" />
          <img src="/img/black_shadow.png" className="black-shadow hide" />
          <img src="/img/fog_1.png"      data-speedx="0.12" data-speedy="0.01" data-speedscroll="0.05" className="parallax fog-1" />
        </div>
      </main>
    </>
  );
}

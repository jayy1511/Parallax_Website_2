import { useEffect, useRef } from "react";
import "./index.css";

export default function Parallax() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const layers = root.querySelectorAll(".parallax");

    let ticking = false, mx = 0, my = 0;

    const onMove = (e) => {
      mx = e.clientX - window.innerWidth / 2;
      my = e.clientY - window.innerHeight / 2;

      if (!ticking) {
        requestAnimationFrame(() => {
          layers.forEach((el) => {
            const sx = parseFloat(el.dataset.speedx || "0");
            const sy = parseFloat(el.dataset.speedy || "0");
            el.style.transform =
              `translateX(calc(-50% + ${-mx * sx}px)) translateY(calc(-50% + ${my * sy}px))`;
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <header>
        <nav>
          <img src="/img/logo.png" alt="Soléa" className="logo" />
          <ul>
            <li><a href="#">Login</a></li>
            <li><a href="#">Sign up</a></li>
            <li className="search">
              <a href="#"><i className="fa-solid fa-magnifying-glass" /></a>
            </li>
            <li className="hamburger">
              <a href="#"><div className="bar" /></a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="vignette" ref={ref}>
          {/* This is the JSX copy of your original <main> images */}
          <img src="/img/background.png" data-speedx="0.3"   data-speedy="0.38"  className="parallax bg-img" />
          <img src="/img/fog_7.png"      data-speedx="0.27"  data-speedy="0.32"  className="parallax fog-7" />
          <img src="/img/mountain_10.png"data-speedx="0.195" data-speedy="0.305" className="parallax mountain-10" />
          <img src="/img/fog_6.png"      data-speedx="0.25"  data-speedy="0.28"  className="parallax fog-6" />
          <img src="/img/mountain_9.png" data-speedx="0.125" data-speedy="0.155" className="parallax mountain-9" />
          <img src="/img/mountain_8.png" data-speedx="0.1"   data-speedy="0.11"  className="parallax mountain-8" />
          <img src="/img/fog_5.png"      data-speedx="0.16"  data-speedy="0.105" className="parallax fog-5" />
          <img src="/img/mountain_7.png" data-speedx="0.1"   data-speedy="0.1"   className="parallax mountain-7" />

          <div className="text parallax" data-speedx="0.07" data-speedy="0.07">
            <h2>China</h2>
            <h1>Zhangjiajie</h1>
          </div>

          <img src="/img/mountain_6.png" data-speedx="0.065" data-speedy="0.05"  className="parallax mountain-6" />
          <img src="/img/fog_4.png"      data-speedx="0.135" data-speedy="0.32"  className="parallax fog-4" />
          <img src="/img/mountain_5.png" data-speedx="0.08"  data-speedy="0.08"  className="parallax mountain-5" />
          <img src="/img/fog_3.png"      data-speedx="0.11"  data-speedy="0.018" className="parallax fog-3" />
          <img src="/img/mountain_4.png" data-speedx="0.059" data-speedy="0.024" className="parallax mountain-4" />
          <img src="/img/mountain_3.png" data-speedx="0.04"  data-speedy="0.018" className="parallax mountain-3" />
          <img src="/img/fog_2.png"      data-speedx="0.15"  data-speedy="0.0115"className="parallax fog-2" />
          <img src="/img/mountain_2.png" data-speedx="0.0235"data-speedy="0.013" className="parallax mountain-2" />
          <img src="/img/mountain_2.png" data-speedx="0.027" data-speedy="0.018" className="parallax mountain-2-2" />
          <img src="/img/mountain_1.png" data-speedx="0.027" data-speedy="0.018" className="parallax mountain-1" />
          <img src="/img/sun_rays.png"   className="sun-rays hide" />
          <img src="/img/black_shadow.png" className="black-shadow hide" />
          <img src="/img/fog_1.png"      data-speedx="0.12"  data-speedy="0.01"  className="parallax fog-1" />
        </div>
      </main>
    </>
  );
}

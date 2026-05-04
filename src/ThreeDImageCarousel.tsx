import React, { useState, useEffect, useRef, useCallback } from "react";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";

interface Slide {
  id: number;
  src: string;
  href: string;
}

interface Props {
  slides: Slide[];
  autoplay?: boolean;
  delay?: number;
}

const styles = `
.cascade-slider_container {
  position: relative;
  max-width: 900px;
  margin: 50px auto;
  height: 400px;
}

.cascade-slider_item {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0.4);
  transition: all 0.8s ease;
  opacity: 0;
}

.cascade-slider_item img {
  width: 250px;
  border-radius: 20px;
}

.cascade-slider_item.now {
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  z-index: 5;
}

.cascade-slider_item.next {
  transform: translate(-150%, -50%) scale(0.6);
  opacity: 1;
}

.cascade-slider_item.prev {
  transform: translate(50%, -50%) scale(0.6);
  opacity: 1;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: white;
  z-index: 10;
}

.arrow.left { left: -50px; }
.arrow.right { right: -50px; }
`;

export default function ThreeDImageCarousel({
  slides,
  autoplay = true,
  delay = 3,
}: Props) {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (autoplay) {
      intervalRef.current = window.setInterval(next, delay * 1000);
      return () => clearInterval(intervalRef.current!);
    }
  }, [next, autoplay, delay]);

  const getClass = (i: number) => {
    if (i === index) return "now";
    if (i === (index + 1) % slides.length) return "next";
    if (i === (index - 1 + slides.length) % slides.length) return "prev";
    return "";
  };

  return (
    <>
      <style>{styles}</style>

      <div className="cascade-slider_container">
        {slides.map((slide, i) => (
          <div key={slide.id} className={`cascade-slider_item ${getClass(i)}`}>
            <img src={slide.src} />
          </div>
        ))}

        <div className="arrow left" onClick={prev}>
          <ArrowLeftCircle size={40} />
        </div>

        <div className="arrow right" onClick={next}>
          <ArrowRightCircle size={40} />
        </div>
      </div>
    </>
  );
}
import ThreeDImageCarousel from "./ThreeDImageCarousel";

function Carosule() {
  const slides = [
    { id: 1, src: "https://picsum.photos/300/200?1", href: "#" },
    { id: 2, src: "https://picsum.photos/300/200?2", href: "#" },
    { id: 3, src: "https://picsum.photos/300/200?3", href: "#" },
    { id: 4, src: "https://picsum.photos/300/200?4", href: "#" },
    { id: 5, src: "https://picsum.photos/300/200?5", href: "#" },
  ];

  return (
    <div style={{ background: "#020617", minHeight: "100vh" }}>
      <ThreeDImageCarousel slides={slides} />
    </div>
  );
}

export default Carosule;
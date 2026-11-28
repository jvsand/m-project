export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">

      {/* 背景画像 */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('/hero.png')",
          filter: "blur(2px)",
        }}
      />
      {/* 暗幕：文字のコントラスト調整 */}
      <div className="absolute inset-0 bg-black/45" />

      {/* テキスト */}
      <div className="relative z-10 text-white">

        <h1 className="text-6xl font-bold tracking-tight mb-6 drop-shadow-lg">
          Full Custom the Hi-Fi
        </h1>

        <h2 className="text-5xl font-light mb-8 drop-shadow-lg">
          M-Project
        </h2>

        <p className="text-lg text-white/90 tracking-wide drop-shadow-md">
          Crafted for pure sound.
        </p>

      </div>

    </section>
  );
}

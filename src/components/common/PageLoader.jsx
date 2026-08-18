const PageLoader = () => {
  return (
    <div
      className="
        flex
        min-h-[70vh]
        items-center
        justify-center
        bg-mtts-navy-950
      "
      role="status"
      aria-label="Chargement de la page"
    >
      <div
        className="
          flex
          flex-col
          items-center
          gap-5
        "
      >
        <div
          className="
            relative
            h-12
            w-12
          "
        >
          <div
            className="
              absolute
              inset-0
              rounded-full
              border-2
              border-white/15
            "
          />

          <div
            className="
              absolute
              inset-0
              animate-spin
              rounded-full
              border-2
              border-transparent
              border-t-mtts-blue-300
            "
          />
        </div>

        <span
          className="
            text-[10px]
            font-extrabold
            uppercase
            tracking-[0.18em]
            text-white/45
          "
        >
          MTTS
        </span>
      </div>
    </div>
  );
};

export default PageLoader;
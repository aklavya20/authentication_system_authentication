import video from "../assets/Meril.mp4";

const BgVideo = () => {
  return (
    <div className="relative w-auto h-[700px] overflow-hidden mx-1 rounded-t-xl bg-zinc-900">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0 bg-zinc-900"
        src={video}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-10" />
    </div>
  );
};

export default BgVideo;

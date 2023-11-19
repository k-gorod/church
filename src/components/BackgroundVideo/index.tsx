import React, { type FC } from "react";

import "./index.scss";

interface IBackgroundVideo {
  src: string;
}

const BackgroundVideo: FC<IBackgroundVideo> = ({ src }) => {
  return (
    <div className="backgroundVideo_wrapper" style={{ zIndex: -2 }}>
      <video
        preload="auto"
        muted={true}
        className="backgroundVideo_video"
        loop={true}
        playsInline={true} // to autoplay on ios
        autoPlay={true}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};

export default BackgroundVideo;

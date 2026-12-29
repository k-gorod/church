import React, { useRef, type FC } from "react";
import Image from "next/image";

import "./index.scss";
import { useAnim } from "anim-react";
import { getBlockPosition } from "hooks/getBlockPosition";

interface IFirstBlock {}

const FirstBlock: FC<IFirstBlock> = () => {
  const titleRef = useRef(null);
  const pRef = useRef(null);
  const firstBlockRef = useRef(null);

  useAnim({
    ref: titleRef,
    animName: "slideFromTop",
    userConfig: {
      startInSight: true,
    },
  });

  useAnim({
    ref: pRef,
    animName: "slideFromBottom",
    userConfig: {
      startInSight: true,
    },
  });

  getBlockPosition("firstBlock", firstBlockRef);

  return (
    <div ref={firstBlockRef} className="app_block app_block_firstBlock">
      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh", zIndex: -1, background: "url('/assets/stars.svg') rgb(30, 34, 37)" }}>
        <Image
          src="/assets/svg-hero.svg"
          fill
          priority
          alt="Hero background"
          className="app_block_firstBlock_hero"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </div>
      <div className="app_block_firstBlock_textPart">
        <h1 ref={titleRef} className="app_block_firstBlock_title">
          Свет Миру
        </h1>
        <p ref={pRef} className="app_block_firstBlock_desc">
          Опять говорил Иисус к народу и сказал им: Я свет миру; кто последует
          за Мною, тот не будет ходить во тьме, но будет иметь свет жизни.
          <br />
          <span>От Иоанна 8:12</span>
        </p>
      </div>
    </div>
  );
};

export default FirstBlock;

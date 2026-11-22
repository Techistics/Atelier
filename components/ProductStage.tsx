'use client';

import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RotateCcw, RotateCw, ZoomIn } from 'lucide-react';

type ProductStageProps = {
  images: string[];
  name: string;
  photo: number;
  onPhotoChange: (index: number) => void;
  onZoom: () => void;
};

/** A lightweight CSS 3D/parallax product presentation. It uses the supplied
 * product photography rather than pretending a 2D image is a true 3D model. */
export default function ProductStage({ images, name, photo, onPhotoChange, onZoom }: ProductStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateYValue = useTransform(pointerX, [-0.5, 0.5], [-9, 9]);
  const rotateXValue = useTransform(pointerY, [-0.5, 0.5], [7, -7]);
  const rotateY = useSpring(rotateYValue, { stiffness: 150, damping: 22 });
  const rotateX = useSpring(rotateXValue, { stiffness: 150, damping: 22 });
  const [manualTurn, setManualTurn] = useState(0);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
    setManualTurn(0);
  };

  return (
    <div className="product-stage-wrap">
      <div
        ref={stageRef}
        className="product-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onDoubleClick={onZoom}
        aria-label="Interactive product presentation. Move your pointer to explore the image."
      >
        <div className="stage-orbit stage-orbit-one" />
        <div className="stage-orbit stage-orbit-two" />
        <span className="stage-index">FORME / OBJECT STUDY 0{photo + 1}</span>
        <motion.div
          className="stage-product-card"
          style={{ rotateX, rotateY, rotateZ: manualTurn, transformStyle: 'preserve-3d' }}
          whileTap={{ scale: 0.985 }}
        >
          <div className="stage-image-shadow" />
          <div className="stage-image-frame">
            <Image src={images[photo]} alt={`${name}, view ${photo + 1}`} fill priority sizes="(max-width: 800px) 100vw, 55vw" />
          </div>
          <span className="stage-side-label">TEXTURE · FORM · FUNCTION</span>
          <span className="stage-depth-mark">F.</span>
        </motion.div>
        <button className="stage-expand" onClick={onZoom} aria-label="Expand product image"><ZoomIn size={15} /><span>EXPAND VIEW</span></button>
        <div className="stage-controls" aria-label="Product view controls">
          <button onClick={() => setManualTurn((value) => Math.max(-5, value - 2))} aria-label="Tilt product left"><RotateCcw size={14} /></button>
          <button onClick={resetTilt} aria-label="Reset product angle"><span>RESET</span></button>
          <button onClick={() => setManualTurn((value) => Math.min(5, value + 2))} aria-label="Tilt product right"><RotateCw size={14} /></button>
        </div>
        <div className="stage-pagination">
          {images.map((_, index) => <button key={index} className={photo === index ? 'active' : ''} onClick={() => onPhotoChange(index)} aria-label={`Show product view ${index + 1}`} aria-pressed={photo === index} />)}
        </div>
        <span className="stage-hint">MOVE TO EXPLORE <span>↗</span></span>
      </div>
    </div>
  );
}

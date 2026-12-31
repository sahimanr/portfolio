import React from 'react';

export default function PixelMascot() {
  const px = 10;

  const C = {
    body: '#9b72ff',
    bodyLight: '#b89aff',
    bodyShade: '#764ee0',
    visor: '#131126',
    visorEdge: '#27224a',
    eye: '#f1ebff',
    eyeGlow: '#c084fc',
    cheek: '#d8b4fe',
    accent: '#c4b5fd',
    spark: '#a78bfa',
    sparkAlt: '#7c5cf5',
    core: '#67e8f9',
  };

  const rect = (x, y, w, h, fill, key, className) => (
    <rect
      key={key}
      x={x * px}
      y={y * px}
      width={w * px}
      height={h * px}
      fill={fill}
      className={className}
    />
  );

  return (
    <div className="pixel-mascot-wrap" aria-hidden="true">
      <div className="pixel-mascot-glow" />
      <svg
        className="pixel-mascot-svg"
        viewBox="0 0 280 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
      >
        <g className="pixel-twinkle pixel-twinkle-1">
          {rect(22, 2, 1, 3, C.spark, 'tr-c1')}
          {rect(21, 3, 3, 1, C.spark, 'tr-c2')}
        </g>

        <g className="pixel-twinkle pixel-twinkle-2">
          {rect(24, 6, 2, 1, C.accent, 'tr-o1')}
          {rect(24, 8, 2, 1, C.accent, 'tr-o2')}
          {rect(23, 7, 1, 1, C.accent, 'tr-o3')}
          {rect(26, 7, 1, 1, C.accent, 'tr-o4')}
        </g>

        <g className="pixel-twinkle pixel-twinkle-3">
          {rect(4, 6, 1, 1, C.bodyLight, 'tl-s1')}
          {rect(3, 7, 3, 1, C.spark, 'tl-s2')}
          {rect(4, 8, 1, 1, C.bodyLight, 'tl-s3')}
        </g>

        <g className="pixel-twinkle pixel-twinkle-2">
          {rect(5, 17, 2, 1, C.sparkAlt, 'bl-o1')}
          {rect(4, 18, 1, 1, C.sparkAlt, 'bl-o2')}
          {rect(7, 18, 1, 1, C.sparkAlt, 'bl-o3')}
          {rect(5, 19, 2, 1, C.sparkAlt, 'bl-o4')}
        </g>

        <g className="pixel-twinkle pixel-twinkle-1">
          {rect(22, 17, 1, 3, C.eyeGlow, 'br-x1')}
          {rect(21, 18, 3, 1, C.eyeGlow, 'br-x2')}
        </g>

        {rect(20, 4, 1, 1, C.core, 'dot-1', 'pixel-twinkle pixel-twinkle-3')}
        {rect(7, 4, 1, 1, C.cheek, 'dot-2', 'pixel-twinkle pixel-twinkle-1')}
        {rect(24, 14, 1, 1, C.core, 'dot-3', 'pixel-twinkle pixel-twinkle-2')}
        {rect(2, 13, 1, 1, C.accent, 'dot-4', 'pixel-twinkle pixel-twinkle-3')}

        <g className="pixel-bot-float">
          {rect(13, 2, 2, 1, C.core, 'ant-tip')}
          {rect(13, 3, 2, 1, C.bodyLight, 'ant-mid')}
          {rect(13, 4, 2, 2, C.bodyShade, 'ant-stem')}

          {rect(10, 5, 8, 1, C.bodyLight, 'head-top')}
          {rect(9, 6, 10, 1, C.body, 'head-r1')}
          {rect(8, 7, 12, 7, C.body, 'head-main')}
          {rect(9, 6, 3, 1, C.bodyLight, 'head-hi')}

          {rect(6, 9, 2, 3, C.bodyShade, 'ear-l')}
          {rect(6, 9, 1, 1, C.bodyLight, 'ear-l-hi')}
          {rect(20, 9, 2, 3, C.bodyShade, 'ear-r')}
          {rect(21, 9, 1, 1, C.bodyLight, 'ear-r-hi')}

          {rect(9, 14, 10, 1, C.bodyShade, 'head-bot')}

          {rect(10, 8, 8, 5, C.visor, 'visor-bg')}
          {rect(9, 9, 1, 3, C.visorEdge, 'visor-l')}
          {rect(18, 9, 1, 3, C.visorEdge, 'visor-r')}

          <g className="pixel-bot-eyes">
            {rect(11, 9, 2, 2, C.eye, 'eye-l')}
            {rect(15, 9, 2, 2, C.eye, 'eye-r')}
            {rect(11, 9, 1, 1, '#ffffff', 'eye-l-g')}
            {rect(15, 9, 1, 1, '#ffffff', 'eye-r-g')}
          </g>

          {rect(10, 11, 1, 1, C.eyeGlow, 'chk-l')}
          {rect(17, 11, 1, 1, C.eyeGlow, 'chk-r')}

          {rect(13, 11, 2, 1, C.core, 'smile')}

          {rect(12, 15, 4, 1, C.visorEdge, 'neck')}

          {rect(10, 16, 8, 1, C.bodyLight, 'body-top')}
          {rect(9, 17, 10, 3, C.body, 'body-main')}
          {rect(10, 20, 8, 1, C.bodyShade, 'body-bot')}

          {rect(7, 17, 2, 1, C.bodyShade, 'arm-l-1')}
          {rect(6, 18, 2, 2, C.body, 'arm-l-2')}
          {rect(19, 17, 2, 1, C.bodyShade, 'arm-r-1')}
          {rect(20, 18, 2, 2, C.body, 'arm-r-2')}

          {rect(12, 17, 4, 2, C.visor, 'core-bg')}
          {rect(13, 17, 2, 1, C.core, 'core-glow-1')}
          {rect(13, 18, 2, 1, C.eyeGlow, 'core-glow-2')}

          {rect(10, 21, 2, 1, C.bodyShade, 'foot-l')}
          {rect(16, 21, 2, 1, C.bodyShade, 'foot-r')}
        </g>

        <rect
          x="100"
          y="227"
          width="80"
          height="4"
          fill="rgba(155, 114, 255, 0.22)"
          className="pixel-shadow"
        />
      </svg>
    </div>
  );
}

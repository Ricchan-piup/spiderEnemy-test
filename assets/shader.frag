precision highp float;

varying vec2 vWorldXY;

uniform sampler2D uTexture;
uniform float uTileSize;

void main() {
  vec2 uv = fract(vWorldXY / uTileSize);
  gl_FragColor = texture2D(uTexture, uv);
}
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface WireframeMotionBackgroundProps {
  className?: string;
}

function createNodeGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(48, 48, 2, 48, 48, 46);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.22, 'rgba(224, 247, 255, 0.92)');
    grad.addColorStop(0.50, 'rgba(56, 189, 248, 0.45)');
    grad.addColorStop(0.78, 'rgba(14, 165, 233, 0.14)');
    grad.addColorStop(1.0, 'rgba(2, 132, 199, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 96, 96);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Stamps normalized axial progress `aAxialT` (0..1 along local Y) onto any geometry
 * so shaders drive continuous light-blue / cyan / translucent-blue gradients and traveling glow.
 */
function stampAxialAttribute(geo: THREE.BufferGeometry, halfLength: number): void {
  const pos = geo.attributes.position;
  const count = pos.count;
  const axial = new Float32Array(count);
  const invSpan = 1 / Math.max(0.001, halfLength * 2);
  for (let i = 0; i < count; i++) {
    axial[i] = THREE.MathUtils.clamp((pos.getY(i) + halfLength) * invSpan, 0, 1);
  }
  geo.setAttribute('aAxialT', new THREE.BufferAttribute(axial, 1));
}

/**
 * Builds high-detail volumetric 3D Double-Helix DNA geometries:
 * 1) Outer smooth translucent crystal-blue backbone tubes (with subtle facet mesh lines)
 * 2) Inner luminous cyan filament tubes for multi-layered 3D volume
 * 3) Rounded 3D cylindrical base-pair rungs with tapered collar transitions
 * 4) Sculpted 3D nucleotide joint spheres (at strand-rung junctions + center bridges)
 */
function buildDnaHelixAssembly(halfLength: number, isSoftwareGl: boolean) {
  const radius = 0.72;
  const turns = 2.55;
  const totalAngle = turns * Math.PI * 2;
  const tubularSegs = isSoftwareGl ? 80 : 144;
  const radialSegs = isSoftwareGl ? 14 : 22;
  const outerBackboneRadius = 0.128;
  const innerCoreRadius = 0.056;
  const rungCount = isSoftwareGl ? 17 : 23;

  const strandPointsA: THREE.Vector3[] = [];
  const strandPointsB: THREE.Vector3[] = [];
  const sampleCount = 110;

  for (let i = 0; i <= sampleCount; i++) {
    const t = i / sampleCount;
    const y = THREE.MathUtils.lerp(-halfLength, halfLength, t);
    const angle = t * totalAngle;
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    strandPointsA.push(new THREE.Vector3(cosA * radius, y, sinA * radius));
    strandPointsB.push(new THREE.Vector3(-cosA * radius, y, -sinA * radius));
  }

  const curveA = new THREE.CatmullRomCurve3(strandPointsA);
  const curveB = new THREE.CatmullRomCurve3(strandPointsB);

  // Outer translucent volumetric 3D tubes
  const strandOuterA = new THREE.TubeGeometry(curveA, tubularSegs, outerBackboneRadius, radialSegs, false);
  const strandOuterB = new THREE.TubeGeometry(curveB, tubularSegs, outerBackboneRadius, radialSegs, false);
  stampAxialAttribute(strandOuterA, halfLength);
  stampAxialAttribute(strandOuterB, halfLength);

  // Inner luminous glowing core filaments (gives true refractive inner-volume depth)
  const strandInnerA = new THREE.TubeGeometry(curveA, tubularSegs, innerCoreRadius, 12, false);
  const strandInnerB = new THREE.TubeGeometry(curveB, tubularSegs, innerCoreRadius, 12, false);
  stampAxialAttribute(strandInnerA, halfLength);
  stampAxialAttribute(strandInnerB, halfLength);

  // Subtle low-poly wireframe cage overlay along outer strand for 3D identity
  const strandCageA = new THREE.TubeGeometry(curveA, Math.floor(tubularSegs * 0.55), outerBackboneRadius * 1.03, 7, false);
  const strandCageB = new THREE.TubeGeometry(curveB, Math.floor(tubularSegs * 0.55), outerBackboneRadius * 1.03, 7, false);
  const strandWireA = new THREE.WireframeGeometry(strandCageA);
  const strandWireB = new THREE.WireframeGeometry(strandCageB);
  stampAxialAttribute(strandWireA, halfLength);
  stampAxialAttribute(strandWireB, halfLength);
  strandCageA.dispose();
  strandCageB.dispose();

  // Merge 3D Rung Cylinders & Sculpted Nucleotide Joint Spheres into efficient buffers
  const rungSolidsPos: number[] = [];
  const rungSolidsNorm: number[] = [];
  const rungSolidsAxial: number[] = [];
  const rungInnerPos: number[] = [];
  const rungInnerNorm: number[] = [];
  const rungInnerAxial: number[] = [];

  const jointSpheresPos: number[] = [];
  const jointSpheresNorm: number[] = [];
  const jointSpheresAxial: number[] = [];

  const glowNodePos: number[] = [];
  const glowNodeAxial: number[] = [];
  const glowNodePhase: number[] = [];

  const upVec = new THREE.Vector3(0, 1, 0);
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const mat4 = new THREE.Matrix4();
  const normMat = new THREE.Matrix3();
  const tmpV = new THREE.Vector3();
  const tmpN = new THREE.Vector3();
  const scaleOne = new THREE.Vector3(1, 1, 1);

  const sphereTemplate = new THREE.SphereGeometry(0.088, isSoftwareGl ? 10 : 14, isSoftwareGl ? 8 : 12).toNonIndexed();
  const centerBeadTemplate = new THREE.SphereGeometry(0.068, isSoftwareGl ? 8 : 12, isSoftwareGl ? 6 : 10).toNonIndexed();

  const appendTemplate = (
    template: THREE.BufferGeometry,
    center: THREE.Vector3,
    axialVal: number,
    outPos: number[],
    outNorm: number[],
    outAxial: number[]
  ) => {
    const tPos = template.attributes.position;
    const tNorm = template.attributes.normal;
    for (let i = 0; i < tPos.count; i++) {
      outPos.push(tPos.getX(i) + center.x, tPos.getY(i) + center.y, tPos.getZ(i) + center.z);
      outNorm.push(tNorm.getX(i), tNorm.getY(i), tNorm.getZ(i));
      outAxial.push(axialVal);
    }
  };

  for (let r = 0; r < rungCount; r++) {
    const t = (r + 0.5) / rungCount;
    const y = THREE.MathUtils.lerp(-halfLength, halfLength, t);
    const angle = t * totalAngle;
    pA.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    pB.set(-Math.cos(angle) * radius, y, -Math.sin(angle) * radius);

    mid.addVectors(pA, pB).multiplyScalar(0.5);
    dir.subVectors(pB, pA);
    const len = Math.max(0.14, dir.length() - outerBackboneRadius * 1.15);
    dir.normalize();
    quat.setFromUnitVectors(upVec, dir);
    mat4.compose(mid, quat, scaleOne);
    normMat.getNormalMatrix(mat4);

    // Outer smooth 3D translucent rung cylinder
    const outerCyl = new THREE.CylinderGeometry(0.048, 0.048, len, isSoftwareGl ? 10 : 14, 1, false).toNonIndexed();
    const oPos = outerCyl.attributes.position;
    const oNorm = outerCyl.attributes.normal;
    for (let i = 0; i < oPos.count; i++) {
      tmpV.fromBufferAttribute(oPos, i).applyMatrix4(mat4);
      tmpN.fromBufferAttribute(oNorm, i).applyMatrix3(normMat).normalize();
      rungSolidsPos.push(tmpV.x, tmpV.y, tmpV.z);
      rungSolidsNorm.push(tmpN.x, tmpN.y, tmpN.z);
      rungSolidsAxial.push(t);
    }
    outerCyl.dispose();

    // Inner glowing filament inside rung
    const innerCyl = new THREE.CylinderGeometry(0.022, 0.022, len * 0.96, 8, 1, false).toNonIndexed();
    const iPos = innerCyl.attributes.position;
    const iNorm = innerCyl.attributes.normal;
    for (let i = 0; i < iPos.count; i++) {
      tmpV.fromBufferAttribute(iPos, i).applyMatrix4(mat4);
      tmpN.fromBufferAttribute(iNorm, i).applyMatrix3(normMat).normalize();
      rungInnerPos.push(tmpV.x, tmpV.y, tmpV.z);
      rungInnerNorm.push(tmpN.x, tmpN.y, tmpN.z);
      rungInnerAxial.push(t);
    }
    innerCyl.dispose();

    // 3D Sculpted Spherical Joint Nodes at both backbone junctions & center hydrogen-bond bead
    appendTemplate(sphereTemplate, pA, t, jointSpheresPos, jointSpheresNorm, jointSpheresAxial);
    appendTemplate(sphereTemplate, pB, t, jointSpheresPos, jointSpheresNorm, jointSpheresAxial);
    appendTemplate(centerBeadTemplate, mid, t, jointSpheresPos, jointSpheresNorm, jointSpheresAxial);

    // Soft halo sprites anchored to junctions + center bead
    for (const anchor of [pA, mid, pB]) {
      glowNodePos.push(anchor.x, anchor.y, anchor.z);
      glowNodeAxial.push(t);
      glowNodePhase.push(r * 0.55 + (anchor === mid ? 1.1 : 0));
    }
  }

  sphereTemplate.dispose();
  centerBeadTemplate.dispose();

  const rungSolidGeo = new THREE.BufferGeometry();
  rungSolidGeo.setAttribute('position', new THREE.Float32BufferAttribute(rungSolidsPos, 3));
  rungSolidGeo.setAttribute('normal', new THREE.Float32BufferAttribute(rungSolidsNorm, 3));
  rungSolidGeo.setAttribute('aAxialT', new THREE.Float32BufferAttribute(rungSolidsAxial, 1));

  const rungInnerGeo = new THREE.BufferGeometry();
  rungInnerGeo.setAttribute('position', new THREE.Float32BufferAttribute(rungInnerPos, 3));
  rungInnerGeo.setAttribute('normal', new THREE.Float32BufferAttribute(rungInnerNorm, 3));
  rungInnerGeo.setAttribute('aAxialT', new THREE.Float32BufferAttribute(rungInnerAxial, 1));

  const jointSphereGeo = new THREE.BufferGeometry();
  jointSphereGeo.setAttribute('position', new THREE.Float32BufferAttribute(jointSpheresPos, 3));
  jointSphereGeo.setAttribute('normal', new THREE.Float32BufferAttribute(jointSpheresNorm, 3));
  jointSphereGeo.setAttribute('aAxialT', new THREE.Float32BufferAttribute(jointSpheresAxial, 1));

  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowNodePos, 3));
  nodeGeo.setAttribute('aAxialT', new THREE.Float32BufferAttribute(glowNodeAxial, 1));
  nodeGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(glowNodePhase, 1));

  return {
    strandOuterA,
    strandOuterB,
    strandInnerA,
    strandInnerB,
    strandWireA,
    strandWireB,
    rungSolidGeo,
    rungInnerGeo,
    jointSphereGeo,
    nodeGeo,
  };
}

/**
 * Volumetric 3D DNA Double Helix Background for DIMENSA's left hero card:
 * - True 3D shaded outer translucent glass tubes + inner luminous cyan cores + 3D nucleotide joint spheres
 * - Directional 3D studio key-lighting, glossy specular highlights, core shadow & soft spatial drop shadow
 * - Palette of Light Sky Blue, Cyan, and Transparent Blue harmonized with DIMENSA identity
 * - Diagonal Top-Left (↖) to Bottom-Right (↘) flow with continuous smooth helical spin & perspective depth
 */
export const WireframeMotionBackground: React.FC<WireframeMotionBackgroundProps> = ({
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const isSoftwareGl = detectSoftwareWebGL();
    const disposables: { dispose: () => void }[] = [];

    const initialWidth = Math.max(container.clientWidth, 160);
    const initialHeight = Math.max(container.clientHeight, 160);
    const initialAspect = initialWidth / initialHeight;

    const scene = new THREE.Scene();
    scene.background = null;

    // Strong perspective FOV & camera proximity give unmistakable 3D spatial depth across foreground/background helix turns
    const camera = new THREE.PerspectiveCamera(46, initialAspect, 0.1, 40);
    camera.position.set(0, 0.08, 4.75);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    const nodeTex = createNodeGlowTexture();
    disposables.push(nodeTex);

    const uTime = { value: 0.0 };
    const uPixelRatio = { value: pixelRatio };

    // ======================== 1. DIAGONAL DNA DOUBLE HELIX (TOP-LEFT ↖ TO BOTTOM-RIGHT ↘) ========================
    const dnaTiltGroup = new THREE.Group();
    // Tilted diagonally from top-left toward bottom-right with slight perspective pitch into the viewport
    dnaTiltGroup.rotation.set(0.26, -0.18, 0.85);
    dnaTiltGroup.position.set(0.32, -0.02, 0.0);
    scene.add(dnaTiltGroup);

    const dnaSpinGroup = new THREE.Group();
    dnaTiltGroup.add(dnaSpinGroup);

    // Subtle soft spatial shadow duplicate offset behind the DNA for floating 3D separation
    const dnaShadowGroup = new THREE.Group();
    dnaShadowGroup.position.set(0.18, -0.18, -0.58);
    dnaTiltGroup.add(dnaShadowGroup);

    const halfLength = 4.9;
    const dna = buildDnaHelixAssembly(halfLength, isSoftwareGl);
    disposables.push(
      dna.strandOuterA,
      dna.strandOuterB,
      dna.strandInnerA,
      dna.strandInnerB,
      dna.strandWireA,
      dna.strandWireB,
      dna.rungSolidGeo,
      dna.rungInnerGeo,
      dna.jointSphereGeo,
      dna.nodeGeo
    );

    // 1A. Soft Projected 3D Depth Shadow Material (behind DNA)
    const dnaShadowMat = new THREE.ShaderMaterial({
      uniforms: {},
      vertexShader: `
        attribute float aAxialT;
        varying float vAxialT;
        void main() {
          vAxialT = aAxialT;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying float vAxialT;
        void main() {
          float endFade = smoothstep(0.0, 0.09, vAxialT) * (1.0 - smoothstep(0.91, 1.0, vAxialT));
          gl_FragColor = vec4(0.06, 0.22, 0.44, 0.095 * endFade);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaShadowMat);

    // 1B. Translucent Volumetric Glass 3D Shader (Key Light + Rim Light + Specular Gloss + Core Shadow + Perspective Depth)
    const dnaGlassMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime,
      },
      vertexShader: `
        attribute float aAxialT;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;
        void main() {
          vAxialT = aAxialT;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          vViewNorm = normalize(normalMatrix * normal);
          // Perspective depth factor: 0.0 = closest turn, 1.0 = deepest turn
          vDepth = clamp((-mvPos.z - 3.3) / 3.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;

        vec3 dimensaPalette(float t) {
          vec3 lightSky = vec3(0.49, 0.83, 0.99);  // #7DD3FC (Biru muda)
          vec3 cyanGlow = vec3(0.13, 0.83, 0.93);  // #22D3EE (Cyan)
          vec3 oceanBlue = vec3(0.06, 0.65, 0.91); // #0EA5E9 (Biru sedang)
          vec3 deepAzure = vec3(0.01, 0.52, 0.78); // #0284C7 (Biru dalam)
          vec3 c1 = mix(lightSky, cyanGlow, smoothstep(0.0, 0.35, t));
          vec3 c2 = mix(c1, oceanBlue, smoothstep(0.35, 0.68, t));
          return mix(c2, deepAzure, smoothstep(0.68, 1.0, t));
        }

        void main() {
          vec3 N = normalize(vViewNorm);
          vec3 V = normalize(vViewDir);

          // Upper-left key light + lower-right cool bounce fill
          vec3 L1 = normalize(vec3(-0.55, 0.78, 0.72));
          vec3 L2 = normalize(vec3(0.60, -0.45, 0.45));
          vec3 H1 = normalize(L1 + V);

          float ndotl1 = dot(N, L1);
          float diffuse = smoothstep(-0.35, 1.0, ndotl1);
          float shadowBand = smoothstep(0.25, -0.75, ndotl1);
          float bounce = max(0.0, dot(N, L2)) * 0.25;
          float spec = pow(max(0.0, dot(N, H1)), 38.0);
          float fresnel = pow(1.0 - max(0.0, abs(dot(N, V))), 2.2);

          // Traveling soft glow along the DNA spiral
          float pulse = pow(0.5 + 0.5 * sin(vAxialT * 10.0 - uTime * 2.1), 3.0);

          vec3 baseCol = dimensaPalette(vAxialT);
          vec3 shadowTint = mix(baseCol * 0.68, vec3(0.05, 0.26, 0.52), 0.42);
          vec3 litCol = mix(shadowTint, baseCol, diffuse + bounce);

          // Add cyan rim & crisp glossy white-cyan specular highlights
          litCol = mix(litCol, vec3(0.45, 0.94, 1.0), fresnel * 0.52 + pulse * 0.24);
          litCol += vec3(0.92, 0.99, 1.0) * spec * 0.88;

          // Perspective depth atmosphere: foreground pops crisply, background softens into sky haze
          litCol = mix(litCol, vec3(0.74, 0.91, 0.99), vDepth * 0.30);

          float endFade = smoothstep(0.0, 0.08, vAxialT) * (1.0 - smoothstep(0.92, 1.0, vAxialT));
          float depthAlpha = mix(1.0, 0.48, vDepth);
          float alpha = (0.30 + fresnel * 0.28 + spec * 0.34 + shadowBand * 0.08 + pulse * 0.10) * endFade * depthAlpha;
          gl_FragColor = vec4(litCol, clamp(alpha, 0.0, 0.85));
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaGlassMat);

    // 1C. Inner Luminous Core Filament Shader (Soft Glowing Heart Inside Strands & Rungs)
    const dnaInnerCoreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime,
      },
      vertexShader: `
        attribute float aAxialT;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;
        void main() {
          vAxialT = aAxialT;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          vViewNorm = normalize(normalMatrix * normal);
          vDepth = clamp((-mvPos.z - 3.3) / 3.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;
        void main() {
          float centerAlign = pow(max(0.0, abs(dot(normalize(vViewNorm), normalize(vViewDir)))), 1.3);
          float pulse = 0.5 + 0.5 * sin(vAxialT * 10.0 - uTime * 2.1);
          vec3 coreCyan = mix(vec3(0.22, 0.86, 0.98), vec3(0.72, 0.96, 1.0), centerAlign * 0.55 + pulse * 0.25);
          float endFade = smoothstep(0.0, 0.08, vAxialT) * (1.0 - smoothstep(0.92, 1.0, vAxialT));
          float depthFade = mix(0.95, 0.42, vDepth);
          float alpha = (0.28 + centerAlign * 0.30 + pulse * 0.14) * endFade * depthFade;
          gl_FragColor = vec4(coreCyan, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaInnerCoreMat);

    // 1D. Sculpted 3D Joint Sphere Material (Glossy Pearl-Cyan Nucleotide Spheres)
    const dnaJointMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime,
      },
      vertexShader: `
        attribute float aAxialT;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;
        void main() {
          vAxialT = aAxialT;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          vViewNorm = normalize(normalMatrix * normal);
          vDepth = clamp((-mvPos.z - 3.3) / 3.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vAxialT;
        varying vec3 vViewNorm;
        varying vec3 vViewDir;
        varying float vDepth;
        void main() {
          vec3 N = normalize(vViewNorm);
          vec3 V = normalize(vViewDir);
          vec3 L = normalize(vec3(-0.55, 0.78, 0.72));
          vec3 H = normalize(L + V);

          float diff = smoothstep(-0.2, 1.0, dot(N, L));
          float spec = pow(max(0.0, dot(N, H)), 42.0);
          float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.4);
          float pulse = pow(0.5 + 0.5 * sin(vAxialT * 10.0 - uTime * 2.1), 2.5);

          vec3 base = mix(vec3(0.08, 0.62, 0.88), vec3(0.45, 0.90, 0.99), diff * 0.75 + pulse * 0.25);
          base += vec3(0.95, 0.99, 1.0) * spec * 0.95;
          base = mix(base, vec3(0.65, 0.96, 1.0), fresnel * 0.45);
          base = mix(base, vec3(0.74, 0.91, 0.99), vDepth * 0.28);

          float endFade = smoothstep(0.0, 0.08, vAxialT) * (1.0 - smoothstep(0.92, 1.0, vAxialT));
          float depthFade = mix(1.0, 0.45, vDepth);
          float alpha = (0.48 + fresnel * 0.24 + spec * 0.28) * endFade * depthFade;
          gl_FragColor = vec4(base, clamp(alpha, 0.0, 0.9));
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaJointMat);

    // 1E. Delicate Translucent Wireframe Cage Accent (Retains clean 3D geometric identity)
    const dnaWireMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime,
      },
      vertexShader: `
        attribute float aAxialT;
        varying float vAxialT;
        varying float vDepth;
        void main() {
          vAxialT = aAxialT;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vDepth = clamp((-mvPos.z - 3.3) / 3.2, 0.0, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vAxialT;
        varying float vDepth;
        void main() {
          float pulse = pow(0.5 + 0.5 * sin(vAxialT * 10.0 - uTime * 2.1), 4.0);
          vec3 col = mix(vec3(0.06, 0.68, 0.92), vec3(0.48, 0.95, 1.0), pulse * 0.65);
          float endFade = smoothstep(0.0, 0.08, vAxialT) * (1.0 - smoothstep(0.92, 1.0, vAxialT));
          float depthFade = mix(0.85, 0.30, vDepth);
          float alpha = (0.14 + pulse * 0.16) * endFade * depthFade;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaWireMat);

    // 1F. Soft Glowing Halo Sprites Along DNA Structure & Ambient Motes
    const dnaGlowMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime,
        uPixelRatio,
        uTex: { value: nodeTex },
      },
      vertexShader: `
        attribute float aAxialT;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAxialT;
        varying float vGlow;
        varying float vDepth;
        void main() {
          vAxialT = aAxialT;
          float wave = pow(0.5 + 0.5 * sin(aAxialT * 10.0 - uTime * 2.1), 2.5);
          float shimmer = 0.5 + 0.5 * sin(uTime * 2.2 + aPhase);
          vGlow = clamp(wave * 0.7 + shimmer * 0.3, 0.0, 1.0);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vDepth = clamp((-mvPos.z - 3.3) / 3.2, 0.0, 1.0);
          float baseSz = mix(0.18, 0.30, vGlow);
          gl_PointSize = clamp(baseSz * uPixelRatio * (270.0 / max(0.5, -mvPos.z)), 4.0, 42.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        varying float vAxialT;
        varying float vGlow;
        varying float vDepth;
        void main() {
          vec4 sprite = texture2D(uTex, gl_PointCoord);
          if (sprite.a < 0.02) discard;
          vec3 col = mix(vec3(0.22, 0.84, 0.98), vec3(0.75, 0.96, 1.0), sprite.r * 0.55);
          float endFade = smoothstep(0.0, 0.08, vAxialT) * (1.0 - smoothstep(0.92, 1.0, vAxialT));
          float depthFade = mix(0.85, 0.35, vDepth);
          float alpha = sprite.a * (0.20 + vGlow * 0.24) * endFade * depthFade;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    disposables.push(dnaGlowMat);

    // Mount Shadow Silhouette (stays synchronized with dnaSpinGroup rotation!)
    const shadowSpinGroup = new THREE.Group();
    dnaShadowGroup.add(shadowSpinGroup);
    shadowSpinGroup.add(
      new THREE.Mesh(dna.strandOuterA, dnaShadowMat),
      new THREE.Mesh(dna.strandOuterB, dnaShadowMat),
      new THREE.Mesh(dna.rungSolidGeo, dnaShadowMat)
    );

    // Mount 3D Volumetric Helix Layers onto dnaSpinGroup
    dnaSpinGroup.add(
      new THREE.Mesh(dna.strandInnerA, dnaInnerCoreMat),
      new THREE.Mesh(dna.strandInnerB, dnaInnerCoreMat),
      new THREE.Mesh(dna.rungInnerGeo, dnaInnerCoreMat),
      new THREE.Mesh(dna.strandOuterA, dnaGlassMat),
      new THREE.Mesh(dna.strandOuterB, dnaGlassMat),
      new THREE.Mesh(dna.rungSolidGeo, dnaGlassMat),
      new THREE.Mesh(dna.jointSphereGeo, dnaJointMat),
      new THREE.LineSegments(dna.strandWireA, dnaWireMat),
      new THREE.LineSegments(dna.strandWireB, dnaWireMat),
      new THREE.Points(dna.nodeGeo, dnaGlowMat)
    );

    // ======================== 2. SUBTLE FLOATING LUMINOUS PARTICLES ========================
    const sparkCount = isSoftwareGl ? 24 : 52;
    const sparkBase = new Float32Array(sparkCount * 3);
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkAxial = new Float32Array(sparkCount);
    const sparkPhase = new Float32Array(sparkCount);

    for (let i = 0; i < sparkCount; i++) {
      const t = (i + 0.5) / sparkCount;
      const y = THREE.MathUtils.lerp(-halfLength * 0.88, halfLength * 0.88, t);
      const ang = ((i * 137.5) % 360) * (Math.PI / 180);
      const rad = 0.96 + ((i * 29) % 100) / 115;
      sparkBase[i * 3] = Math.cos(ang) * rad;
      sparkBase[i * 3 + 1] = y;
      sparkBase[i * 3 + 2] = Math.sin(ang) * rad;
      sparkPos[i * 3] = sparkBase[i * 3];
      sparkPos[i * 3 + 1] = y;
      sparkPos[i * 3 + 2] = sparkBase[i * 3 + 2];
      sparkAxial[i] = t;
      sparkPhase[i] = (i * 0.71) % (Math.PI * 2);
    }

    const sparkGeo = new THREE.BufferGeometry();
    const sparkPosAttr = new THREE.BufferAttribute(sparkPos, 3);
    sparkPosAttr.setUsage(THREE.DynamicDrawUsage);
    sparkGeo.setAttribute('position', sparkPosAttr);
    sparkGeo.setAttribute('aAxialT', new THREE.BufferAttribute(sparkAxial, 1));
    sparkGeo.setAttribute('aPhase', new THREE.BufferAttribute(sparkPhase, 1));

    const sparkPoints = new THREE.Points(sparkGeo, dnaGlowMat);
    dnaTiltGroup.add(sparkPoints);
    disposables.push(sparkGeo);

    let lastTimeMs = performance.now();
    let elapsedSec = 0;
    let frameId = 0;
    let disposed = false;
    let isDocHidden = typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || isDocHidden) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed || isDocHidden) return;

      const nowMs = performance.now();
      const delta = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
      lastTimeMs = nowMs;
      elapsedSec += delta;
      uTime.value = elapsedSec;

      // Smooth continuous 3D helical rotation (mirrored onto projected shadow layer)
      const nextSpin = (dnaSpinGroup.rotation.y + delta * 0.38) % (Math.PI * 2);
      dnaSpinGroup.rotation.y = nextSpin;
      shadowSpinGroup.rotation.y = nextSpin;

      // Subtle continuous breathing float preserving Top-Left -> Bottom-Right diagonal framing
      dnaTiltGroup.position.y = -0.02 + Math.sin(elapsedSec * 0.65) * 0.045;
      dnaTiltGroup.rotation.x = 0.26 + Math.cos(elapsedSec * 0.45) * 0.035;

      // Ambient drifting particles orbiting softly around the helix
      for (let i = 0; i < sparkCount; i++) {
        const i3 = i * 3;
        const ph = sparkPhase[i];
        sparkPos[i3] = sparkBase[i3] + Math.cos(elapsedSec * 0.5 + ph) * 0.07;
        sparkPos[i3 + 1] = sparkBase[i3 + 1] + Math.sin(elapsedSec * 0.38 + ph) * 0.08;
        sparkPos[i3 + 2] = sparkBase[i3 + 2] + Math.sin(elapsedSec * 0.5 + ph) * 0.07;
      }
      sparkPosAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      const hiddenNow = document.visibilityState === 'hidden';
      if (hiddenNow === isDocHidden) return;
      isDocHidden = hiddenNow;
      if (hiddenNow) {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
      } else if (!disposed) {
        lastTimeMs = performance.now();
        tick();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!isDocHidden) {
      tick();
    }

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 120);
      const h = Math.max(container.clientHeight, 120);
      camera.aspect = w / h;
      camera.clearViewOffset();
      camera.updateProjectionMatrix();
      const nextRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      uPixelRatio.value = nextRatio;
      renderer.setPixelRatio(nextRatio);
      renderer.setSize(w, h);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);

      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`bg-transparent pointer-events-none select-none ${className}`}
      aria-label="Animasi 3D DNA Double Helix Digital Diagonal DIMENSA"
      role="img"
    />
  );
};

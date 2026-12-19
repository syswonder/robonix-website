// Both hands and forearms are original procedural meshes. No third-party models.
// The design coordinates match ref/creation_of_robot.png (1672 × 941).
import * as THREE from 'three';

const WIDTH = 1672, HEIGHT = 941;
const hero = document.getElementById('hero');
const canvas = document.getElementById('hands');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
const scene = new THREE.Scene();
// 透视相机：z=0 平面正好铺满设计画幅，近处的线更亮、远处的沉入背景
const FOV = 28, DIST = (HEIGHT / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const camera = new THREE.PerspectiveCamera(FOV, WIDTH / HEIGHT, 100, 6000);
const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const navy = new THREE.Color(0x0b1430);
const surface = new THREE.MeshBasicMaterial({
  color: navy, side: THREE.DoubleSide,
  polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2
});
const wire = new THREE.LineBasicMaterial({ vertexColors: true });

// Bake the static pose once. Two draw calls per hand, with a common depth
// buffer for all shells, joints and lines. No triangulation across plates.
class Draft {
  constructor(color) {
    this.color = new THREE.Color(color);
    this.faces = [];
    this.lines = [];
    this.colors = [];
  }
  face(a, b, c) {
    this.faces.push(...a, ...b, ...c);
  }
  line(a, b, weight) {
    // Preblend once so crossing wires stay at the same subdued brightness.
    const ink = navy.clone().lerp(this.color, weight);
    this.lines.push(...a, ...b);
    this.colors.push(...ink, ...ink);
  }
  band(a, b, weight, stride = 1) {
    for (let i = 0; i < a.length; ++i) {
      const j = (i + 1) % a.length;
      this.face(a[i], a[j], b[i]);
      this.face(b[i], a[j], b[j]);
      if (i % stride === 0) this.line(a[i], b[i], weight);
    }
  }
  build() {
    const geometry = array => new THREE.BufferGeometry().setAttribute(
      'position', new THREE.Float32BufferAttribute(array, 3)
    );
    const edges = geometry(this.lines);
    edges.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry(this.faces), surface), new THREE.LineSegments(edges, wire));
    scene.add(group);
    return group;
  }
}

// Section data: centre (x, y, depth towards camera), two radii, tangent
// angle in the reference plane. A shared loft keeps the hidden-line surface
// and its meridians coincident, even where a finger curls back on itself.
function loft(draft, sections, ink, { power = 1, steps = 1, sides = 32, stride = 2, hoops = 1 } = {}) {
  const curve = t => Math.sign(t) * Math.abs(t) ** power;
  let last;
  for (let i = 0; i <= (sections.length - 1) * steps; i++) {
    const j = Math.floor(i / steps), t = (i % steps) / steps;
    const a = sections[Math.max(0, j - 1)], b = sections[j];
    const c = sections[Math.min(j + 1, sections.length - 1)];
    const d = sections[Math.min(j + 2, sections.length - 1)];
    const [x, y, z, r, depth, angle] = b.map((p, k) => catmullRom(t, a[k], p, c[k], d[k]));
    const tilt = THREE.MathUtils.degToRad(angle);
    const ring = Array.from({ length: sides }, (_, k) => {
      const theta = 2 * Math.PI * k / sides;
      const v = r * curve(Math.cos(theta));
      return vec(x - v * Math.sin(tilt), y + v * Math.cos(tilt), z + depth * curve(Math.sin(theta)));
    });
    if (last) draft.band(last, ring, ink, stride);
    const cap = i === 0 || i === (sections.length - 1) * steps;
    ring.forEach((p, k) => {
      const q = ring[(k + 1) % sides];
      if (cap) draft.face(vec(x, y, z), p, q);
      if (i % (steps / hoops) === 0) draft.line(p, q, ink * (cap ? 1.35 : .85));
    });
    last = ring;
  }
}

function humanHand() {
  const hand = new Draft(0xc9d4f2);
  const skin = (sections, ink = .19) => loft(hand, sections, ink, { steps: 4, sides: 40 });
  // Continuous dorsal surface, from the forearm through the metacarpals.
  loft(hand, [
    [-60,496,0,118,111,0], [0,484,0,105,105,0], [48,478,0,96,99,0],
    [95,469,0,91,90,0], [143,461,0,83,85,0], [187,452,0,75,80,0],
    [226,446,0,72,79,0], [249,448,0,72,80,0], [284,465,0,80,85,0],
    [309,470,0,82,91,0], [342,475,0,83,97,0], [375,482,0,85,103,0],
    [410,482,0,84,105,0], [441,478,0,76,99,0], [470,469,0,65,89,0],
    [495,457,0,53,70,0], [515,450,0,42,51,0], [537,446,0,31,36,0],
    [552,445,0,19,21,0], [560,444,0,3,4,0]
  ], .14, { steps: 4, sides: 48, hoops: 2 });
  skin([
    [457,445,14,32,38,0], [495,442,20,37,39,0], [519,444,28,35,38,0],
    [546,444,30,31,35,0], [573,445,31,31,34,0], [599,445,32,30,33,0],
    [624,444,33,29,31,4], [644,447,33,28,30,10], [665,454,34,25,27,12],
    [689,460,34,22,25,11], [707,464,34,23,25,12], [728,470,34,22,23,11],
    [750,474,34,20,22,6], [765,474,34,18,19,3], [776,473,34,12,13,0], [781,472,34,2,3,0]
  ], .33);
  // Middle, ring and little fingers lie successively deeper under the palm.
  skin([
    [490,479,-27,38,36,24], [530,500,-24,31,36,32], [560,522,-20,32,34,40],
    [584,542,-15,32,33,53], [592,555,-11,31,32,82], [588,580,-8,28,29,102],
    [581,606,-5,29,28,104], [575,626,-1,27,27,115], [563,642,3,25,25,125],
    [551,659,9,22,23,126], [544,671,12,16,18,123], [543,681,14,9,11,117], [542,685,14,3,4,108]
  ]);
  skin([
    [450,510,-78,36,36,53], [494,547,-77,35,36,47], [520,572,-76,30,32,63],
    [535,602,-69,28,28,85], [534,632,-60,26,26,117], [516,651,-52,25,25,148],
    [494,662,-46,22,23,152], [476,675,-41,18,19,146], [469,683,-38,11,13,145], [465,687,-36,4,6,145]
  ], .155);
  skin([
    [420,520,-113,33,33,49], [448,559,-113,29,29,55], [468,592,-112,26,26,70],
    [478,616,-108,24,24,108], [465,631,-102,21,22,151], [442,640,-97,19,19,169],
    [427,644,-94,12,14,166], [421,645,-93,4,4,167]
  ], .125);
  // Thenar eminence, thumb knuckle and pad, in front of the curled digits.
  skin([
    [265,452,1,44,44,12], [310,466,25,63,62,12], [328,473,38,66,65,18], [348,484,48,67,64,22],
    [375,504,68,56,57,31], [401,526,85,43,52,36], [433,549,97,36,45,34],
    [464,571,105,38,40,35], [482,583,110,38,39,38], [504,599,115,35,37,39],
    [521,612,118,31,33,39], [535,622,119,26,28,39], [545,629,120,16,18,40], [549,633,120,4,5,40]
  ], .21);
  // Curved nail plate follows the last thumb segment.
  loft(hand, [
    [505,601,149,6,3,39], [510,605,150,16,4,39], [521,613,150,19,5,39],
    [532,621,144,17,5,39], [538,625,138,12,4,39], [541,628,133,5,2,39]
  ], .24, { steps: 3, stride: 8 });
  return hand.build();
}

function catmullRom(t, a, b, c, d) {
  const m = (c - a) / 2, n = (d - b) / 2;
  return b + t * (m + t * (3 * (c - b) - 2 * m - n + t * (2 * (b - c) + m + n)));
}

function robotHand() {
  const arm = new Draft(0x8fa9ff);
  const plate = (rows, ink = .45) => loft(arm, rows, ink, { power: .75, sides: 40, stride: 4 });
  function pin([x, y, z], radius) {
    let prev;
    for (const [depth, size] of [[-.85,.78],[-.66,1],[.65,1],[.81,.88],[.81,.65],[.98,.58],[.98,.33],[1,.31]]) {
      const centre = vec(x, y, z + depth * radius);
      const rim = Array.from({length: 24}, (_, i) => {
        const t = Math.PI * i / 12;
        return centre.clone().add(vec(Math.cos(t), Math.sin(t), 0).multiplyScalar(size * radius));
      });
      if (prev) arm.band(prev, rim, .32, 4);
      rim.forEach((p, i) => {
        const q = rim[(i+1) % rim.length];
        if (depth === 1) {
          arm.face(centre, p, q);
          if (i % 4 === 0) arm.line(p, rim[(i + 4) % 24], .65);
        } else if (size > .33) {
          arm.line(p, q, .55);
        }
      });

      prev = rim;
    }
  }
  function digit(path, radius) {
    for (let i = 0; i < path.length - 1; i++) {
      const a = vec(...path[i]), b = vec(...path[i+1]);
      const angle = THREE.MathUtils.radToDeg(Math.atan2(b.y - a.y, b.x - a.x));
      const r = radius * (1 - i * .08);
      const end = i === path.length - 2;
      pin(path[i], r * .92);
      const row = (s, h, w = h) => [...a.clone().lerp(b, s), h*r, w*r, angle];
      plate([
        row(0,.6), row(.12,.76), row(.16,1), row(.22,.98), row(.32,.965),
        ...(end ? [row(.62,.87), row(.82,.76), row(.94,.55), row(.99,.33), row(1,.21)]
          : [row(.68,.91), row(.79,.95), row(.84,.98), row(.88,.75), row(1,.56)])
      ]);
    }
  }
  digit([[1076,450,35],[982,448,38],[907,460,41],[832,476,44]], 29);
  digit([[1070,479,-24],[1006,553,-18],[1025,623,-14],[1062,684,-9]], 26);
  digit([[1112,496,-72],[1057,574,-70],[1077,646,-58],[1131,685,-52]], 26);
  digit([[1150,510,-113],[1110,580,-108],[1123,635,-98],[1179,652,-90]], 23);
  digit([[1235,541,106],[1142,586,112],[1056,632,118]], 32);

  // Knuckle bridge, armour on the back of the hand and the thumb socket.
  plate([[1054,465,0,16,27,6],[1086,459,0,34,52,7],[1114,459,0,47,77,8],
    [1164,479,0,63,88,8],[1240,495,0,74,95,8],[1324,495,0,63,82,8],
    [1362,491,0,48,64,10],[1385,493,0,37,54,10]]);
  loft(arm, [
    [1087,429,24,3,17,0],[1102,424,24,12,41,0],[1134,422,24,16,65,0],
    [1200,425,24,17,83,0],[1286,431,24,18,76,0],[1360,438,24,14,56,0],
    [1380,438,24,9,36,2],[1385,438,24,3,23,2]
  ], .52, {steps: 3, stride: 4});
  loft(arm, [
    [1164,458,54,17,27,-26],[1198,471,68,39,42,-21],[1228,490,65,64,56,-14],
    [1252,502,60,79,62,-8],[1288,509,55,72,60,0],[1330,509,49,60,56,9],
    [1360,506,41,42,44,14],[1368,502,39,23,35,16]
  ], .47, {steps: 3, stride: 4});

  // Raised dorsal rail and the row of actuators behind the thumb.
  plate([[1112,429,78,6,12,7],[1128,429,86,11,21,7],[1187,438,97,11,23,10],
    [1218,451,102,8,16,21]], .35);
  for (let i = 0; i < 3; ++i) {
    const x = 1104 + 22*i, y = 467 + 19*i;
    plate([[x-11,y-8,76,6,8,35],[x,y,89,9,12,35],[x+24,y+16,94,9,11,35],
      [x+38,y+22,90,6,8,35]], .32);
  }

  // Stepped bearing and flared, panelled forearm.
  plate([
    [1331,500,-11,46,60,9],[1364,500,-11,49,65,10],[1374,499,-11,57,71,11],
    [1385,500,-11,58,73,12],[1390,501,-11,62,75,13],[1402,504,-11,63,76,15],
    [1408,506,-11,56,74,17],[1434,516,-11,61,75,18],[1450,519,-11,71,80,20]
  ], .4);
  plate([
    [1439,517,-8,73,83,18],[1448,519,-8,82,88,19],[1462,524,-8,80,90,20],
    [1510,546,-8,84,95,21],[1590,579,-8,91,109,23],[1673,619,-8,102,119,25],
    [1780,695,-8,120,133,26]
  ], .36);
  // Seams and service panels on the cylindrical cuff.
  plate([[1466,480,52,7,10,23],[1494,490,75,12,13,23],[1554,512,83,12,16,22],
    [1630,543,94,13,17,23],[1740,589,105,15,19,24]], .39);
  plate([[1578,602,101,4,6,31],[1600,615,110,17,10,31],[1635,630,113,24,12,32],
    [1706,677,118,24,12,32]], .32);
  for (let i = 0; i < 4; ++i) {
    const x = 1350 - 8*i, y = 464 + 24*i;
    plate([[x,y,11,6,9,18],[x+31,y+6,70,8,10,18],[x+66,y+16,76,8,11,18],
      [x+91,y+22,68,7,9,18],[x+114,y+31,49,7,9,18]], .34);
  }
  pin([1555,512,99], 6);
  pin([1632,544,111], 6);
  return arm.build();
}

// Preserve the measured framing as the site changes the hero's aspect ratio.
const human = humanHand(), robot = robotHand();
// 以两手相触处为轴整体缓慢转动，鼠标再叠加一点转角，转起来才看得出纵深
const root = new THREE.Group(), pivot = new THREE.Group();
root.add(human, robot);
root.scale.y = -1;
root.position.set(-WIDTH/2, HEIGHT/2, 0);
pivot.add(root);
scene.add(pivot);
scene.fog = new THREE.Fog(navy, DIST - 160, DIST + 260);
camera.position.z = DIST;
let mx = 0, my = 0;
hero.addEventListener('mousemove', e => {
  const r = hero.getBoundingClientRect();
  mx = (e.clientX - r.left) / r.width - .5;
  my = (e.clientY - r.top) / r.height - .5;
});
hero.addEventListener('mouseleave', () => { mx = my = 0; });

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clock = new THREE.Clock();
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  draw();
}
function draw() {
  const dt = Math.min(clock.getDelta(), .1);
  const t = reduced.matches ? 0 : clock.elapsedTime;
  const reach = Math.sin(t * .32) * 1.5;
  human.position.set(reach, Math.sin(t * .38) * 1.6, 0);
  robot.position.set(-reach, Math.sin(t * .34) * 1.4, 0);
  const yaw = reduced.matches ? 0 : Math.sin(t * .22) * .22 + mx * .3;
  const pitch = reduced.matches ? 0 : Math.sin(t * .17) * .06 + my * .16;
  pivot.rotation.y = THREE.MathUtils.damp(pivot.rotation.y, yaw, 3, dt);
  pivot.rotation.x = THREE.MathUtils.damp(pivot.rotation.x, pitch, 3, dt);
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}

// 首屏离开视口时停止渲染，避免滚动时和页面争 GPU
let heroVisible = true;
function updateMotion() {
  renderer.setAnimationLoop(reduced.matches || !heroVisible ? null : draw);
  draw();
}
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; updateMotion(); }).observe(hero);
new ResizeObserver(resize).observe(canvas);
reduced.addEventListener('change', updateMotion);
resize();
updateMotion();

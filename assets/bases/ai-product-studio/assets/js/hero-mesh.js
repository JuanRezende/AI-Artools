(function () {
  var canvas = document.getElementById('meshGL');
  if (canvas && window.THREE) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 15;

    // Minimal faceted geometric shape
    var geometry = new THREE.IcosahedronGeometry(3, 0);
    var material = new THREE.MeshStandardMaterial({
      color: 0xE34A32,
      emissive: 0x7a2012,
      roughness: 0.3,
      metalness: 0.6,
      flatShading: true
    });
    var mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    var mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(10, 10, 10);
    scene.add(mainLight);
    var fillLight = new THREE.DirectionalLight(0xF05A3C, 0.6);
    fillLight.position.set(-10, -5, 5);
    scene.add(fillLight);

    function resize(){
      var w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      mesh.position.x = (w < 1024) ? 0 : 4.5;
    }
    window.addEventListener('resize', resize);
    resize();

    var t = 0;
    (function frame(){
      t += 0.01;
      mesh.rotation.x = t * 0.2;
      mesh.rotation.y = t * 0.3;
      mesh.position.y = 0.4 + Math.sin(t * 1.2) * 0.3;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    })();
  }
})();

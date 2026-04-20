import React, { useRef } from "react";
import { View } from "react-native";
import { GLView } from "expo-gl";
import { Renderer } from "expo-three";
import * as THREE from "three";
import { Asset } from "expo-asset";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

export default function ModelViewer() {
  const rotationRef = useRef(0);

  const onContextCreate = async (gl) => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      gl.drawingBufferWidth / gl.drawingBufferHeight,
      0.1,
      1000
    );
    camera.position.z = 3;

    const renderer = new Renderer({ gl });
    renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight);

    const light = new THREE.AmbientLight(0xffffff, 1);
    scene.add(light);

    // Load model
  const asset = Asset.fromModule(require("../assets/model.glb"));
    await asset.downloadAsync();

    const loader = new GLTFLoader();
    loader.load(
      asset.uri,
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(1.2, 1.2, 1.2);
        scene.add(model);

        const animate = () => {
          requestAnimationFrame(animate);

          model.rotation.y += 0.01; // 🔥 rotation

          renderer.render(scene, camera);
          gl.endFrameEXP();
        };

        animate();
      },
      undefined,
      (error) => console.error(error)
    );
  };

  return (
    <View style={{ height: 200, width: "100%" }}>
      <GLView style={{ flex: 1 }} onContextCreate={onContextCreate} />
    </View>
  );
}
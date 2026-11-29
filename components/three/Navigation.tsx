"use client";

import { useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Object3D, Vector3 } from "three";

import { navigationPoints } from "./data/Navigation";
import NavigationHotspot from "../ui/navigation/NavigationHotspot";
import { getHotspotEntranceDelay } from "../ui/navigation/navigationMotion";
import { NavigationController } from "./NavigationController";
import { NavigationHistory } from "./NavigationHistory";
import { navigationService } from "./NavigationService";

export default function Navigation() {
  // Cargamos el modelo de navegación.
  const { scene } = useGLTF("/models/Navigation.glb");

  // Creamos el historial una sola vez.
  const navigationHistory = useRef(
    new NavigationHistory()
  );

  // Guardamos las cámaras encontradas.
  const cameras = useRef(
    new Map<string, Object3D>()
  );

  // Creamos el controlador una sola vez.
  const navigationController = useRef(
    new NavigationController(
      navigationHistory.current,
      cameras.current
    )
  );

  // Inicializamos el servicio.
  useEffect(() => {

    navigationService.initialize(
      navigationController.current,
      navigationHistory.current
    );
  }, []);

  // Conectamos el botón Atrás del navegador.
  useEffect(() => {
    const history = navigationHistory.current;

    history.start(() => {
      navigationController.current.goBack(true);
    });

    return () => {
      history.stop();
    };
  }, []);

  // Buscamos y preparamos todos los hotspots.
  const hotspots = navigationPoints
    .map((point) => {
      // Buscamos el hotspot dentro del GLB.
      const hotspot = scene.getObjectByName(
        point.hotspot
      );

      // Buscamos la cámara asociada.
      const camera = scene.getObjectByName(
        point.camera
      );

      // Comprobamos que existan ambos objetos.
      if (!hotspot || !camera) {
        console.warn(
          `Navigation: no se encontró ${point.hotspot} o ${point.camera}`
        );

        return null;
      }

      // Guardamos la cámara asociada al punto.
      cameras.current.set(point.id, camera);

      // Creamos la posición del hotspot.
      const position = new Vector3();

      // Obtenemos su posición dentro del mundo 3D.
      hotspot.getWorldPosition(position);

      // Ocultamos el objeto original del GLB.
      hotspot.visible = false;

      // Guardamos los datos del punto.
      return {
        point,
        position,
      };
    })
    .filter(Boolean);

  return (
    <>
      <primitive object={scene} />

      {hotspots.map((item, index) => {
        if (!item) return null;

        return (
          <NavigationHotspot
            key={item.point.id}
            position={item.position}
            label={item.point.label ?? ""}
            className={item.point.className}
            entranceDelay={getHotspotEntranceDelay(index)}
            onNavigate={() => {
              navigationService.navigateTo(
                item.point.id
              );
            }}
          />
        );
      })}
    </>
  );
}

// Precargamos el modelo.
useGLTF.preload(
  "/models/Navigation.glb"
);

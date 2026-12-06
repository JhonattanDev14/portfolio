import type { ComponentType } from "react";
import NextContent from "./skills/next";
import ReactContent from "./skills/react";
import PhpContent from "./skills/php";
import LaravelContent from "./skills/laravel";
import ThreeContent from "./skills/three";
import TypeScriptContent from "./skills/ts";
import BlenderContent from "./skills/blender";
import GitHubContent from "./skills/github";
import VSCodeContent from "./skills/vs";
import MysqlContent from "./skills/mysql";
import ExpoContent from "./skills/expo";

export type NavigationContentProps = { onClose: () => void };

const contentById: Record<string, ComponentType<NavigationContentProps>> = {
  next: NextContent,
  react: ReactContent,
  php: PhpContent,
  laravel: LaravelContent,
  three: ThreeContent,
  ts: TypeScriptContent,
  blender: BlenderContent,
  github: GitHubContent,
  vs: VSCodeContent,
  mysql: MysqlContent,
  expo: ExpoContent,
};

export function getNavigationContent(id: string) {
  return contentById[id];
}

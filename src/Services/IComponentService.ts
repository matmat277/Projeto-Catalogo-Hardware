import { Component } from "../model/Component";
import { ComponentType } from "../model/ComponentType";

// interface

export interface IComponentService {
  getAllComponents(): Component[];

  getComponentById(id: number): Component | undefined;

  getComponentsSortedByPrice(order: "asc" | "desc"): Component[];

  getComponentsSortedAlphabetically(): Component[];

  getComponentsByType(type: ComponentType): Component[];
}

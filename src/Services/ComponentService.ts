import Database from "../databases/Database";
import { Component } from "../model/Component";
import { IComponentService } from "./IComponentService";
import { ComponentType } from "../model/ComponentType";

export default class ComponentService implements IComponentService {
  private database: Database;

  constructor(database: Database) {
    this.database = database;
  }

  public getAllComponents(): Component[] {
    return this.database.getComponents();
  }

  public getComponentById(id: number): Component | undefined {
    return this.database
      .getComponents()
      .find((component) => component.getId() === id);
  }

  public getComponentsSortedByPrice(
    order: "asc" | "desc"
    ): Component[] {
    const components = this.database.getComponents();

    return this.ordenar(components, (a, b) => {
        if (order === "asc") {
            return a.getPrice() - b.getPrice();
        }
      
        return b.getPrice() - a.getPrice();
    });
  }

  public getComponentsSortedAlphabetically(): Component[] {
    const components = this.database.getComponents();

    return this.ordenar(components, (a, b) =>
        a.getModel().localeCompare(b.getModel())
    );
  }

  public getComponentsByType(type: ComponentType): Component[] {
    return this.database
      .getComponents()
      .filter((component) => component.getType() === type);
  }

  private ordenar<T>(items: T[], comparador: (a: T, b: T) => number): T[] {
    return [...items].sort(comparador);
  }
  // ^  Nesse caso, o objetivo é criar um método que receba qualquer lista e uma função responsável por comparar seus elementos.
}

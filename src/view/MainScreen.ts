import MainController from "../controller/MainController";
import { ComponentStatus } from "../model/ComponentStatus";
import promptSync = require("prompt-sync");
import { Component } from "../model/Component";
import { ComponentType } from "../model/ComponentType";
import MyError from "../model/MyError";

export default class MainScreen {
  private prompt = promptSync();

  private controller: MainController;

  constructor(controller: MainController) {
    this.controller = controller;
    this.openFirstScreen();
  }

  private getStatusLabel(status: ComponentStatus): string {
    switch (status) {
      case ComponentStatus.AVAILABLE:
        return "Disponível";

      case ComponentStatus.OUT_OF_STOCK:
        return "Sem estoque";

      case ComponentStatus.DISCONTINUED:
        return "Fora de linha";

      default:
        return "Status desconhecido";
    }
  }

  private openFirstScreen(): void {
    let option: number = 0;

    while (option != 3) {
      option = Number(
        this.prompt(
          "DIGITE:\n1 para iniciar uma build customizada.\n2 para Listar componentes dispońiveis.\n3 para Sair.\n",
        ),
      );

      switch (option) {
        case 1:
          this.buildScreen();
          break;

        case 2:
          this.listScreen();
          break;

        case 3:
          console.log("Programa encerrado.");
          break;

        default:
          console.log("Entre com um número entre 1 e 3");
          break;
      }
    }
  }

  //método para construir um computador
  private buildScreen(): void {
    const computer = this.controller.getNewComputer();
    let option: number = -1;
    let mensagem = "";

    while (option !== 0) {
      console.log("\n=== MONTAR COMPUTADOR ===");
      this.printComponents(this.controller.getAllComponents());
      console.log("\nDigite o ID da peça para adicioná-la.");
      console.log("0 - Finalizar montagem");

      if (mensagem !== "") {
        console.log("\n" + mensagem);
        mensagem = "";
      }

      option = Number(this.prompt("Sua escolha: "));

      if (option === 0) {
        break;
      }

      const component = this.controller.getComponentById(option);

      if (!component) {
        mensagem = "ID não encontrado.";
        continue;
      }

      try {
        computer.adicionarComponente(component);
        mensagem = "Componente adicionado.";
      } catch (erro) {
        if (erro instanceof MyError) {
          mensagem = erro.message;
        } else {
          mensagem = "Ocorreu um erro inesperado.";
        }
      }
    }
    1;
    console.log("\n=== SEU COMPUTADOR ===");
    console.log(computer.getDescricaoBuild());
    console.log("Preço total: R$ " + computer.getPrecoTotal().toFixed(2));
  }

  private listScreen(): void {
    console.log("\n=== LISTAR COMPONENTES ===");
    console.log("1 - Ordem original");
    console.log("2 - Menor para maior preço");
    console.log("3 - Maior para menor preço");
    console.log("4 - Ordem alfabética");
    console.log("5 - Filtrar por tipo");

    const option = Number(this.prompt("Sua escolha: "));

    let components: Component[];

    switch (option) {
      case 1:
        components = this.controller.getAllComponents();
        break;

      case 2:
        components = this.controller.getComponentsSortedByPrice("asc");
        break;

      case 3:
        components = this.controller.getComponentsSortedByPrice("desc");
        break;

      case 4:
        components = this.controller.getComponentsSortedAlphabetically();
        break;

      case 5:
        components = this.filterComponentsByType();
        break;

      default:
        console.log("Opção inválida.");
        return;
    }

    console.log("\n=== COMPONENTES CADASTRADOS ===");
    this.printComponents(components);
  }

  private printComponents(components: Component[]): void {
    for (let component of components) {
      console.log("\nID: " + component.getId());
      console.log("Marca: " + component.getBrand());
      console.log("Modelo: " + component.getModel());
      console.log("Status: " + this.getStatusLabel(component.getStatus()));
      console.log("Preço: R$ " + component.getPrice().toFixed(2));
      console.log("-----------------------------");
    }
  }

  private filterComponentsByType(): Component[] {
    console.log("\n=== FILTRAR POR TIPO ===");
    console.log("1 - CPU");
    console.log("2 - GPU");
    console.log("3 - RAM");
    console.log("4 - PSU");
    console.log("5 - Placa-mãe");

    const option = Number(this.prompt("Sua escolha: "));

    const types = [
      ComponentType.CPU,
      ComponentType.GPU,
      ComponentType.RAM,
      ComponentType.PSU,
      ComponentType.MOTHERBOARD,
    ];

    if (option < 1 || option > types.length || !Number.isInteger(option)) {
      console.log("Tipo inválido.");
      return [];
    }

    return this.controller.getComponentsByType(types[option - 1]);
  }
}

// The angular-cf-signals-nozone keyed implementation of js-framework-benchmark,
// by Stefan Krause and contributors, Apache License 2.0:
// https://github.com/krausest/js-framework-benchmark/blob/ee78ea9253dc57104e60c4450b74d8c656f6bb8c/frameworks/keyed/angular-cf-signals-nozone/src/app/app.component.ts
// Changed: the rows from ../common/data.js.
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { buildData } from "../common/data.js";

interface Data {
  id: number;
  label: string;
}

@Component({
    selector: "app-root",
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: "./app.component.html"
})
export class AppComponent {
  data = signal<Array<Data>>([]);
  selected = signal<number | undefined | null>(undefined);

  run() {
    this.data.set(buildData(1000));
    this.selected.set(null);
  }

  runLots() {
    this.data.set(buildData(10000));
    this.selected.set(null);
  }

  add() {
    this.data.update((data) => [...data, ...buildData(1000)]);
  }

  update() {
    this.data.update((data) => {
      for (let i = 0; i < data.length; i += 10) {
        const item = data[i];
        data[i] = { ...item, label: item.label + " !!!" };
      }
      return data;
    });
  }

  clear() {
    this.data.set([]);
    this.selected.set(null);
  }

  swapRows() {
    const tmp = this.data();
    if (tmp.length > 998) {
      const a = tmp[1];
      tmp[1] = tmp[998];
      tmp[998] = a;
      this.data.set(tmp);
    }
  }

  itemById(index: number, item: Data) {
    return item.id;
  }

  delete(id: number) {
    this.data.update((d) => {
      const idx = d.findIndex((d) => d.id === id);
      return [...d.slice(0, idx), ...d.slice(idx + 1)];
    });
  }
}

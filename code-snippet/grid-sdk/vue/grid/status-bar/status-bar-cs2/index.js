import Vue from "vue";
<<<<<<< HEAD
import { GridPlugin, Filter, Page, Selection, Sort, StatusBar } from "@syncfusion/ej2-vue-grids";
=======
import { GridPlugin, Filter, Selection, Sort, StatusBar } from "@syncfusion/ej2-vue-grids";
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
import { data } from "./datasource.js";

Vue.use(GridPlugin);

new Vue({
  el: "#app",
  template: `
    <div id="app">
      <ejs-grid :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
<<<<<<< HEAD
        :allowSorting="true" :allowPaging="true" :allowSelection="true" :selectionSettings="selectionSettings"
=======
        :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
        <e-columns>
          <e-column field="ProductID" headerText="Product ID" width="120" textAlign="Right" :isPrimaryKey="true"></e-column>
          <e-column field="ProductName" headerText="Product Name" width="160"></e-column>
          <e-column field="Category" headerText="Category" width="140"></e-column>
          <e-column field="PurchasePrice" headerText="Purchase Price" width="140" format="C2" textAlign="Right"></e-column>
          <e-column field="SellingPrice" headerText="Selling Price" width="140" format="C2" textAlign="Right"></e-column>
          <e-column field="AvailableStock" headerText="Available Stock" width="150" textAlign="Right"></e-column>
        </e-columns>
      </ejs-grid>
    </div>
  `,
  data() {
    return {
      data,
      filterSettings: { type: "Excel" },
<<<<<<< HEAD
      selectionSettings: { mode: "Cell", type: "Multiple", cellSelectionMode: "Box" },
=======
      selectionSettings: { mode: "Cell", type: "Multiple" },
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      statusBarSettings: {
        items: [
          {
            key: "selectedAgg",
            type: "SelectedCellAggregates",
<<<<<<< HEAD
            position: "Center",
            statusPanelParams: { aggregateFunctions: ["Avg", "Max", "Max"] }
          },
          { key: "totalRows", type: "TotalRowCount", position: "Right" }
=======
            position: "Right",
            statusPanelParams: { aggregateFunctions: ["Avg", "Sum", "Max"] }
          }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        ]
      }
    };
  },
  provide: {
<<<<<<< HEAD
    grid: [Filter, Selection, Sort, Page, StatusBar]
=======
    grid: [Filter, Selection, Sort, StatusBar]
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  }
});

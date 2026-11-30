<template>
  <div id="app">
    <ejs-grid :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
<<<<<<< HEAD
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
      :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
=======
      :allowSorting="true" :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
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
</template>
<script>
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Filter,
<<<<<<< HEAD
  Selection,
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  Sort,
  StatusBar
} from "@syncfusion/ej2-vue-grids";
import { data as products } from "./datasource.js";

export default {
  name: "App",
  components: {
    "ejs-grid": GridComponent,
    "e-columns": ColumnsDirective,
    "e-column": ColumnDirective
  },
  data() {
    return {
      data: products,
      filterSettings: { type: "Excel" },
<<<<<<< HEAD
      selectionSettings: { mode: "Row", type: "Multiple" },
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      statusBarSettings: {
        items: [
          {
            key: "custom",
            type: "Custom",
            position: "Right",
            statusPanelParams: {
              template: (context) => {
                const panel = document.createElement("div");
<<<<<<< HEAD
                panel.textContent = "Total Data Count: " + context.totalCount;
                panel.style.color = "#2563eb";
                return panel;
              }
            }
          },
          {
            key: "selectionCount",
            type: "Custom",
            position: "Center",
            statusPanelParams: {
              template: (context) => {
                const panel = document.createElement("div");
                panel.textContent = "Selected Rows: " + context.selectedCount;
                panel.style.color = "#ef4444";
=======
                panel.textContent = "Total Revenue: " + context.totalCount;
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
                return panel;
              }
            }
          }
        ]
      }
    };
  },
  provide: {
<<<<<<< HEAD
    grid: [Filter, Selection, Sort, StatusBar]
=======
    grid: [Filter, Sort, StatusBar]
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  }
};
</script>

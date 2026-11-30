<template>
  <div id="app">
<<<<<<< HEAD
    <ejs-grid ref="grid" :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings" :dataBound="dataBound"
      :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
      <e-columns>
        <e-column field="BookingID" headerText="Booking ID" width="120" textAlign="Left" :isPrimaryKey="true"></e-column>
        <e-column field="CustomerName" headerText="Customer Name" width="160"></e-column>
        <e-column field="PropertyArea" headerText="Property Area" width="140"></e-column>
        <e-column field="BookingDate" headerText="Booking Date" width="140" format="yMd" textAlign="Right"></e-column>
        <e-column field="Location" headerText="Location" width="140"></e-column>
        <e-column field="PaymentAmount" headerText="Payment Amount" width="140" format="C2" textAlign="Right"></e-column>
        <e-column field="PaymentStatus" headerText="Payment Status" width="140"></e-column>
=======
    <ejs-grid :dataSource="data" :allowFiltering="true" :filterSettings="filterSettings"
      :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings"
      :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="320px">
      <e-columns>
        <e-column field="ProductID" headerText="Product ID" width="120" textAlign="Right" :isPrimaryKey="true"></e-column>
        <e-column field="ProductName" headerText="Product Name" width="160"></e-column>
        <e-column field="Category" headerText="Category" width="140"></e-column>
        <e-column field="PurchasePrice" headerText="Purchase Price" width="140" format="C2" textAlign="Right"></e-column>
        <e-column field="SellingPrice" headerText="Selling Price" width="140" format="C2" textAlign="Right"></e-column>
        <e-column field="AvailableStock" headerText="Available Stock" width="150" textAlign="Right"></e-column>
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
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
  Selection,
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
<<<<<<< HEAD
      isInitial: true,
      filterSettings: {
        type: "Excel",
        columns: [{ field: "PaymentStatus", operator: "equal", value: "Paid" }]
      },
      selectionSettings: { mode: "Row", type: "Multiple" },
      statusBarSettings: {
        items: [
          { key: "filteredTotalRows", type: "TotalAndFilteredRowCount", position: "Right" },
          { key: "selectedCount", type: "SelectedRowCount", position: "Right" }
=======
      filterSettings: { type: "Excel" },
      selectionSettings: { mode: "Row", type: "Multiple" },
      statusBarSettings: {
        items: [
          { key: "totalRows", type: "TotalRowCount", position: "Left" },
          { key: "filteredRows", type: "FilteredRowCount", position: "Left" },
          { key: "filteredTotalRows", type: "TotalAndFilteredRowCount", position: "Right" },
          { key: "selectedCount", type: "SelectedRowCount", position: "Center" }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        ]
      }
    };
  },
  provide: {
    grid: [Filter, Selection, Sort, StatusBar]
<<<<<<< HEAD
  },
  methods: {
    dataBound() {
      if (this.isInitial && this.$refs.grid) {
        this.$refs.grid.ej2Instances.selectRows([0, 2, 5]);
        this.isInitial = false;
      }
    }
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  }
};
</script>

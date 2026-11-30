<<<<<<< HEAD
import { Component, ViewChild } from '@angular/core';
import { FilterService, StatusBarService, FilterSettingsModel, GridComponent, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { bookingData } from './datasource';
=======
import { Component } from '@angular/core';
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
import { groceryProducts } from './datasource';
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c

@Component({
  imports: [GridModule],
  providers: [FilterService, StatusBarService, SelectionService, SortService],
  standalone: true,
  selector: 'app-root',
  template: `
<<<<<<< HEAD
    <ejs-grid #grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
      [allowSelection]='true' [selectionSettings]='selectionSettings' [dataBound]='onDataBound' height='320px'>
      <e-columns>
        <e-column field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey='true'></e-column>
        <e-column field='CustomerName' headerText='Customer Name' width='160'></e-column>
        <e-column field='PropertyArea' headerText='Property Area' width='140'></e-column>
        <e-column field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right'></e-column>
        <e-column field='Location' headerText='Location' width='140'></e-column>
        <e-column field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='PaymentStatus' headerText='Payment Status' width='140'></e-column>
=======
    <ejs-grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
      [allowSelection]='true' [selectionSettings]='selectionSettings' height='320px'>
      <e-columns>
        <e-column field='ProductID' headerText='Product ID' width='120' textAlign='Right' isPrimaryKey='true'></e-column>
        <e-column field='ProductName' headerText='Product Name' width='160'></e-column>
        <e-column field='Category' headerText='Category' width='140'></e-column>
        <e-column field='PurchasePrice' headerText='Purchase Price' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='SellingPrice' headerText='Selling Price' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='AvailableStock' headerText='Available Stock' width='150' textAlign='Right'></e-column>
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      </e-columns>
    </ejs-grid>
  `
})
export class AppComponent {
<<<<<<< HEAD
  @ViewChild('grid') public grid!: GridComponent;
  public data = bookingData;
  private isInitial = true;
  public filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
  };
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
  public statusBarSettings = {
    items: [
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
    ]
  };

  public onDataBound = (): void => {
    if (this.isInitial) {
      this.grid.selectRows([0, 2, 5]);
      this.isInitial = false;
    }
  };
=======
  public data = groceryProducts;
  public filterSettings: FilterSettingsModel = { type: 'Excel' };
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
  public statusBarSettings = {
    items: [
      { key: 'totalRows', type: 'TotalRowCount', position: 'Left' },
      { key: 'filteredRows', type: 'FilteredRowCount', position: 'Left' },
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Center' }
    ]
  };
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
}

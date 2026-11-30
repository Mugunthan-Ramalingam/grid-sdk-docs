import { Component } from '@angular/core';
<<<<<<< HEAD
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, PageService, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
=======
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
import { groceryProducts } from './datasource';

@Component({
  imports: [GridModule],
<<<<<<< HEAD
  providers: [FilterService, StatusBarService, PageService, SelectionService, SortService],
=======
  providers: [FilterService, StatusBarService, SelectionService, SortService],
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  standalone: true,
  selector: 'app-root',
  template: `
    <ejs-grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
<<<<<<< HEAD
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true' [allowPaging]='true'
=======
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      [allowSelection]='true' [selectionSettings]='selectionSettings' height='320px'>
      <e-columns>
        <e-column field='ProductID' headerText='Product ID' width='120' textAlign='Right' isPrimaryKey='true'></e-column>
        <e-column field='ProductName' headerText='Product Name' width='160'></e-column>
        <e-column field='Category' headerText='Category' width='140'></e-column>
        <e-column field='PurchasePrice' headerText='Purchase Price' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='SellingPrice' headerText='Selling Price' width='140' format='C2' textAlign='Right'></e-column>
        <e-column field='AvailableStock' headerText='Available Stock' width='150' textAlign='Right'></e-column>
      </e-columns>
    </ejs-grid>
  `
})
export class AppComponent {
  public data = groceryProducts;
  public filterSettings: FilterSettingsModel = { type: 'Excel' };
<<<<<<< HEAD
  public selectionSettings = { mode: 'Cell', type: 'Multiple', cellSelectionMode: 'Box' };
=======
  public selectionSettings = { mode: 'Cell', type: 'Multiple' };
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  public statusBarSettings = {
    items: [
      {
        key: 'selectedAgg',
        type: 'SelectedCellAggregates',
<<<<<<< HEAD
        position: 'Center',
        statusPanelParams: { aggregateFunctions: ['Avg', 'Max', 'Max'] }
      },
      { key: 'totalRows', type: 'TotalRowCount', position: 'Right' }
=======
        position: 'Right',
        statusPanelParams: { aggregateFunctions: ['Avg', 'Sum', 'Max'] }
      }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
    ]
  };
}

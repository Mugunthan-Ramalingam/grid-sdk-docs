import { Component } from '@angular/core';
<<<<<<< HEAD
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, SelectionService, SortService } from '@syncfusion/ej2-angular-grids';
=======
import { FilterService, StatusBarService, FilterSettingsModel, GridModule, SortService } from '@syncfusion/ej2-angular-grids';
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
import { groceryProducts } from './datasource';

@Component({
  imports: [GridModule],
  providers: [FilterService, StatusBarService, SelectionService, SortService],
  standalone: true,
  selector: 'app-root',
  template: `
    <ejs-grid [dataSource]='data' [enableStatusBar]='true' [statusBarSettings]='statusBarSettings'
<<<<<<< HEAD
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true'
      [allowSelection]='true' [selectionSettings]='selectionSettings' height='320px'>
=======
      [allowFiltering]='true' [filterSettings]='filterSettings' [allowSorting]='true' height='320px'>
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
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
  public selectionSettings = { mode: 'Row', type: 'Multiple' };
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  public statusBarSettings = {
    items: [
      {
        key: 'custom',
        type: 'Custom',
        position: 'Right',
        statusPanelParams: {
          template: (context: { totalCount: number }): HTMLElement => {
            const panel = document.createElement('div');
<<<<<<< HEAD
            panel.textContent = 'Total Data Count: ' + context.totalCount;
            panel.style.color = '#2563eb';
            return panel;
          }
        }
      },
      {
        key: 'selectionCount',
        type: 'Custom',
        position: 'Center',
        statusPanelParams: {
          template: (context: { selectedCount: number }): HTMLElement => {
            const panel = document.createElement('div');
            panel.textContent = 'Selected Rows: ' + context.selectedCount;
            panel.style.color = '#ef4444';
=======
            panel.textContent = 'Total Revenue: ' + context.totalCount;
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
            return panel;
          }
        }
      }
    ]
  };
}

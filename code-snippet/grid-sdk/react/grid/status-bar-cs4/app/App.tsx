import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  FilterSettingsModel,
  GridComponent,
  Inject,
<<<<<<< HEAD
  Selection,
  SelectionSettingsModel,
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  Sort,
  StatusBar
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
<<<<<<< HEAD
  const selectionSettings: SelectionSettingsModel = { mode: 'Row', type: 'Multiple' };
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  const filterSettings: FilterSettingsModel = { type: 'Excel' };
  const statusBarSettings = {
    items: [
      {
        key: 'custom',
<<<<<<< HEAD
        type: 'Custom',
        position: 'Right',
        statusPanelParams: {
          template: (context: { totalCount: number }): HTMLElement => {
            const panel = document.createElement('div');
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
        type: 'Custom' as const,
        position: 'Right' as const,
        statusPanelParams: {
          template: (context: { totalCount: number }): HTMLElement => {
            const panel = document.createElement('div');
            panel.textContent = 'Total Revenue: ' + context.totalCount;
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
            return panel;
          }
        }
      }
    ]
  };

  return (
    <div>
      <GridComponent
        dataSource={data}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
<<<<<<< HEAD
        allowSelection={true}
        selectionSettings={selectionSettings}
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
          <ColumnDirective field='ProductID' headerText='Product ID' width='120' textAlign='Right' />
          <ColumnDirective field='ProductName' headerText='Product Name' width='160' />
          <ColumnDirective field='Category' headerText='Category' width='140' />
          <ColumnDirective field='PurchasePrice' headerText='Purchase Price' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='SellingPrice' headerText='Selling Price' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='AvailableStock' headerText='Available Stock' width='150' textAlign='Right' />
        </ColumnsDirective>
<<<<<<< HEAD
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
=======
        <Inject services={[Filter, Sort, StatusBar]} />
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      </GridComponent>
    </div>
  );
}

export default App;

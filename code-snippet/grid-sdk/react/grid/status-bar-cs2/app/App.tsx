import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  FilterSettingsModel,
  GridComponent,
  Inject,
<<<<<<< HEAD
  Page,
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  Selection,
  SelectionSettingsModel,
  Sort,
  StatusBar
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
<<<<<<< HEAD
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Cell', cellSelectionMode: 'Box' };
=======
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Cell' };
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  const filterSettings: FilterSettingsModel = { type: 'Excel' };
  const statusBarSettings = {
    items: [
      {
        key: 'selectedAgg',
<<<<<<< HEAD
        type: 'SelectedCellAggregates',
        position: 'Center',
        statusPanelParams: { aggregateFunctions: ['Avg', 'Max', 'Max'] }
      },
      { key: 'totalRows', type: 'TotalRowCount', position: 'Right' }
=======
        type: 'SelectedCellAggregates' as const,
        position: 'Right' as const,
        statusPanelParams: { aggregateFunctions: ['Avg', 'Sum', 'Max'] }
      }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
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
        allowPaging={true}
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        allowSelection={true}
        selectionSettings={selectionSettings}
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
        <Inject services={[Filter, Selection, Sort, Page, StatusBar]} />
=======
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
      </GridComponent>
    </div>
  );
}

export default App;

import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  FilterSettingsModel,
  GridComponent,
  Inject,
  Selection,
  SelectionSettingsModel,
  Sort,
  StatusBar
} from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
<<<<<<< HEAD
  const gridRef = React.useRef<GridComponent | null>(null);
  const isInitial = React.useRef(true);
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Row' };
  const filterSettings: FilterSettingsModel = {
    type: 'Excel',
    columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
  };
  const onDataBound = () => {
    if (gridRef.current && isInitial.current) {
      gridRef.current.selectRows([0, 2, 5]);
      isInitial.current = false;
    }
  };
  const statusBarSettings = {
    items: [
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount', position: 'Right' },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
=======
  const selectionSettings: SelectionSettingsModel = { type: 'Multiple', mode: 'Row' };
  const filterSettings: FilterSettingsModel = { type: 'Excel' };
  const statusBarSettings = {
    items: [
      { key: 'totalRows', type: 'TotalRowCount' as const, position: 'Left' as const },
      { key: 'filteredRows', type: 'FilteredRowCount' as const, position: 'Left' as const },
      { key: 'filteredTotalRows', type: 'TotalAndFilteredRowCount' as const, position: 'Right' as const },
      { key: 'selectedCount', type: 'SelectedRowCount' as const, position: 'Center' as const }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
    ]
  };

  return (
    <div>
      <GridComponent
<<<<<<< HEAD
        ref={gridRef}
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        dataSource={data}
        height={320}
        allowFiltering={true}
        filterSettings={filterSettings}
        allowSorting={true}
<<<<<<< HEAD
        dataBound={onDataBound}
=======
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        allowSelection={true}
        selectionSettings={selectionSettings}
        enableStatusBar={true}
        statusBarSettings={statusBarSettings}
      >
        <ColumnsDirective>
<<<<<<< HEAD
          <ColumnDirective field='BookingID' headerText='Booking ID' width='120' textAlign='Left' isPrimaryKey={true} />
          <ColumnDirective field='CustomerName' headerText='Customer Name' width='160' />
          <ColumnDirective field='PropertyArea' headerText='Property Area' width='140' />
          <ColumnDirective field='BookingDate' headerText='Booking Date' width='140' format='yMd' textAlign='Right' />
          <ColumnDirective field='Location' headerText='Location' width='140' />
          <ColumnDirective field='PaymentAmount' headerText='Payment Amount' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='PaymentStatus' headerText='Payment Status' width='140' />
=======
          <ColumnDirective field='ProductID' headerText='Product ID' width='120' textAlign='Right' />
          <ColumnDirective field='ProductName' headerText='Product Name' width='160' />
          <ColumnDirective field='Category' headerText='Category' width='140' />
          <ColumnDirective field='PurchasePrice' headerText='Purchase Price' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='SellingPrice' headerText='Selling Price' width='140' format='C2' textAlign='Right' />
          <ColumnDirective field='AvailableStock' headerText='Available Stock' width='150' textAlign='Right' />
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
        </ColumnsDirective>
        <Inject services={[Filter, Selection, Sort, StatusBar]} />
      </GridComponent>
    </div>
  );
}

export default App;

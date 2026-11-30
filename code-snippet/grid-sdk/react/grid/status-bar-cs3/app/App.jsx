import { ColumnDirective, ColumnsDirective, Filter, GridComponent, Inject, Selection, Sort, StatusBar } from '@syncfusion/ej2-react-grids';
import * as React from 'react';
import { data } from './datasource';

function App() {
  const selectionSettings = { type: 'Multiple', mode: 'Row' };
  const filterSettings = { type: 'Excel' };
<<<<<<< HEAD
  const statusBarValueFormatter = (params) => params.value.toLocaleString() + ' K';
=======
  const statusBarValueFormatter = (params) => params.value.toLocaleString();
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  const statusBarSettings = {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Left',
        statusPanelParams: { valueFormatter: statusBarValueFormatter }
      },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Center' }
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

import { Grid, Filter, Selection, Sort, StatusBar } from '@syncfusion/ej2-grids';
<<<<<<< HEAD
import { bookingData } from './datasource.ts';
=======
import { groceryProducts } from './datasource.ts';
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c

Grid.Inject(Filter, Selection, Sort, StatusBar);

const statusBarValueFormatter = (params: { value: number }): string =>
<<<<<<< HEAD
  params.value.toLocaleString() + ' K';

const grid = new Grid({
  dataSource: bookingData,
  height: 320,
=======
  params.value.toLocaleString();

const grid = new Grid({
  dataSource: groceryProducts,
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'totalRows',
        type: 'TotalRowCount',
        position: 'Left',
        statusPanelParams: { valueFormatter: statusBarValueFormatter }
      },
      { key: 'selectedCount', type: 'SelectedRowCount', position: 'Center' }
    ]
  },
  columns: [
<<<<<<< HEAD
    { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
    { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
    { field: 'PropertyArea', headerText: 'Property Area', width: 140 },
    { field: 'BookingDate', headerText: 'Booking Date', width: 140, format: 'yMd', textAlign: 'Right' },
    { field: 'Location', headerText: 'Location', width: 140 },
    { field: 'PaymentAmount', headerText: 'Payment Amount', width: 140, format: 'C2', textAlign: 'Right' },
    { field: 'PaymentStatus', headerText: 'Payment Status', width: 140 }
=======
    { field: 'ProductID', headerText: 'Product ID', textAlign: 'Right', width: 120 },
    { field: 'ProductName', headerText: 'Product Name', width: 160 },
    { field: 'Category', headerText: 'Category', width: 140 },
    { field: 'PurchasePrice', headerText: 'Purchase Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'SellingPrice', headerText: 'Selling Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'AvailableStock', headerText: 'Available Stock', textAlign: 'Right', width: 150 }
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  ]
});

grid.appendTo('#Grid');

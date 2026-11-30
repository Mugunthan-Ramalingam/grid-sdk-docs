<<<<<<< HEAD
ej.grids.Grid.Inject(ej.grids.Filter, ej.grids.Selection, ej.grids.Sort, ej.grids.StatusBar);

var grid = new ej.grids.Grid({
  dataSource: data,
  height: 320,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
  allowSelection: true,
  selectionSettings: { mode: 'Row', type: 'Multiple' },
=======
ej.grids.Grid.Inject(ej.grids.Filter, ej.grids.Sort, ej.grids.StatusBar);

var grid = new ej.grids.Grid({
  dataSource: data,
  allowFiltering: true,
  filterSettings: { type: 'Excel' },
  allowSorting: true,
>>>>>>> 56756e7372224a284a5da862af482eaab2dc8e4c
  enableStatusBar: true,
  statusBarSettings: {
    items: [
      {
        key: 'custom',
        type: 'Custom',
        position: 'Right',
        statusPanelParams: {
          template: function (context) {
            var panel = document.createElement('div');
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
          template: function (context) {
            var panel = document.createElement('div');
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
  },
  columns: [
    { field: 'ProductID', headerText: 'Product ID', textAlign: 'Right', width: 120 },
    { field: 'ProductName', headerText: 'Product Name', width: 160 },
    { field: 'Category', headerText: 'Category', width: 140 },
    { field: 'PurchasePrice', headerText: 'Purchase Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'SellingPrice', headerText: 'Selling Price', format: 'C2', textAlign: 'Right', width: 140 },
    { field: 'AvailableStock', headerText: 'Available Stock', textAlign: 'Right', width: 150 }
  ]
});

grid.appendTo('#Grid');

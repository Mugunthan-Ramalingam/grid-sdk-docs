---
layout: post
title: Tool Panel in Blazor DataGrid | Syncfusion®
description: Learn how to configure the Tool Panel in the Blazor DataGrid to manage columns, filters, selected-row editing, and custom content.
platform: grid-sdk
control: DataGrid
documentation: ug
---

# Tool Panel in Blazor DataGrid

The Tool Panel is a sidebar docked to the left or right edge of the [Blazor DataGrid](https://www.syncfusion.com/blazor-components/blazor-datagrid). It provides built-in panels for managing column visibility, filtering columns, and editing selected rows, as well as a custom panel for application-defined content.

Each configured panel appears as a button in the sidebar. Select a button to open or switch panels. Select the active button to close the panel.

Key features of the Tool Panel:

* **Built-in panels**: `Columns` shows or hides Grid columns, `Filters` filters eligible columns, and `Edit` edits selected rows.
* **Custom panels**: Render application content using `GridToolPanelTemplate`.
* **Flexible layout**: Set the sidebar position, pixel width, and whether it pushes or overlays the Grid.
* **Runtime control**: Open, close, refresh, or toggle the sidebar using Grid methods.

## Enable the tool panel

Set [EnableToolPanel](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Grids.SfGrid-1.html) to `true` and configure the sidebar with `GridToolPanelSettings`. Define panels either as nested `GridToolPanels` and `GridToolPanel` components or through the `ToolPanels` list. When no panels are configured, the built-in Columns panel is used.

```razor
@using Syncfusion.Blazor.Grids

<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true">
    <GridToolPanelSettings Position="ToolPanelPosition.Right"
                           Type="ToolPanelDisplayType.Push"
                           Width="280px"
                           DefaultToolPanel="columns">
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
            <GridToolPanel Id="filters" Type="ToolPanelType.Filters" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Order.CustomerID)" />
        <GridColumn Field="@nameof(Order.ShipCity)" />
    </GridColumns>
</SfGrid>
```

`Orders` is the Grid data source. The panel settings and panel types are defined in the `Syncfusion.Blazor.Grids` namespace.

| Setting | Description |
|---------|-------------|
| `ToolPanels` | Panels shown in the sidebar, in button order. Use this list instead of nested `GridToolPanels` markup; a non-empty list takes precedence over nested panels. |
| `Position` | Sidebar edge: `Left` or `Right`. The edge is mirrored in right-to-left layouts. Default: `Right`. |
| `Type` | Sidebar layout: `Push` narrows the Grid content; `Over` overlays the Grid. Default: `Push`. |
| `Width` | Sidebar width in pixels. Other units fall back to the default width. Default: `280px`. |
| `DefaultToolPanel` | ID of the panel to open on the initial render. If not set, panels start closed unless `OpenByDefault` is `true`. |
| `OpenByDefault` | Opens the first configured panel on the initial render when `DefaultToolPanel` does not identify a configured panel. Default: `false`. |
| `HiddenByDefault` | Hides the entire sidebar initially. Use `ToggleSideBarAsync` to show or hide it at runtime. Default: `false`. |
| `HideButtons` | Hides the sidebar button strip without closing the active panel. A panel can still be opened programmatically. Default: `false`. |

Each `GridToolPanel` supports the following settings:

| Setting | Description |
|---------|-------------|
| `Id` | Panel ID, used by `DefaultToolPanel` and `OpenToolPanelAsync`. Built-in panels default to `columns`, `filters`, or `edit`; assign an ID to custom panels. |
| `Type` | Panel content: `Columns`, `Filters`, `Edit`, or `Custom`. Default: `Custom`. |
| `HeaderText` | Text shown on the sidebar button. Built-in panels use localized labels when omitted. |
| `IconCss` | CSS class for the sidebar button icon. Built-in panels use their default icons when omitted. |
| `Tooltip` | Tooltip for the sidebar button. Defaults to the panel header text. |
| `Visible` | Whether the panel button is shown. Default: `true`. |
| `Columns` | Field names included in the built-in `Filters` or `Edit` panel. `null` includes all eligible fields; an empty list includes none. |
| `GridToolPanelTemplate` | Razor content rendered by a `Custom` panel. |

## Columns and Filters panel

The built-in Columns panel lists Grid columns and lets users show or hide them. The Filters panel provides filtering controls for eligible columns. Enable filtering on the Grid with `AllowFiltering="true"` and configure the desired filter behavior with `GridFilterSettings`. Columns with `AllowFiltering="false"` are not available in the Filters panel.

Add the built-in panels to `GridToolPanels`:

```razor
<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true" AllowFiltering="true">
    <GridToolPanelSettings DefaultToolPanel="filters">
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
            <GridToolPanel Id="filters" Type="ToolPanelType.Filters" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridFilterSettings Type="FilterType.CheckBox" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" />
        <GridColumn Field="@nameof(Order.CustomerID)" AllowFiltering="false" />
        <GridColumn Field="@nameof(Order.ShipCity)" />
    </GridColumns>
</SfGrid>
```

## Edit panel

The built-in Edit panel displays editable fields for the selected Grid row or rows. Enable row selection and editing on the Grid. Define a primary-key column when editing multiple selected rows.

```razor
<SfGrid TValue="Order" DataSource="@Orders" EnableToolPanel="true" AllowSelection="true">
    <GridToolPanelSettings DefaultToolPanel="edit">
        <GridToolPanels>
            <GridToolPanel Id="edit" Type="ToolPanelType.Edit" />
        </GridToolPanels>
    </GridToolPanelSettings>
    <GridSelectionSettings Type="SelectionType.Single" Mode="SelectionMode.Row" />
    <GridEditSettings AllowEditing="true" />
    <GridColumns>
        <GridColumn Field="@nameof(Order.OrderID)" IsPrimaryKey="true" />
        <GridColumn Field="@nameof(Order.CustomerID)" />
        <GridColumn Field="@nameof(Order.ShipCity)" />
    </GridColumns>
</SfGrid>
```

The panel follows the Grid's edit settings, column edit configuration, templates, and validation rules. If no row is selected, there are no selected-row values to edit.

## Custom panel

Use a `GridToolPanel` with `Type="ToolPanelType.Custom"` (the default) and provide content through `GridToolPanelTemplate`. Assign an ID so the panel can be opened programmatically.

```razor
<GridToolPanelSettings DefaultToolPanel="summary">
    <GridToolPanels>
        <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
        <GridToolPanel Id="summary" HeaderText="Summary" IconCss="e-info">
            <GridToolPanelTemplate>
                <div class="grid-summary">
                    <h3>Order summary</h3>
                    <p>Show application-defined content in this panel.</p>
                </div>
            </GridToolPanelTemplate>
        </GridToolPanel>
    </GridToolPanels>
</GridToolPanelSettings>
```

## Control the tool panel at runtime

Use the Grid reference to open a configured panel, close the current panel, or toggle the sidebar:

```razor
<button @onclick="OpenColumnsPanel">Show columns</button>
<SfGrid @ref="Grid" TValue="Order" DataSource="@Orders" EnableToolPanel="true">
    <GridToolPanelSettings>
        <GridToolPanels>
            <GridToolPanel Id="columns" Type="ToolPanelType.Columns" />
        </GridToolPanels>
    </GridToolPanelSettings>
</SfGrid>

@code {
    private SfGrid<Order> Grid;

    private async Task OpenColumnsPanel()
    {
        await Grid.OpenToolPanelAsync("columns");
    }
}
```

Use `CloseToolPanelAsync` to close the active panel, `ToggleSideBarAsync` to show or hide the entire sidebar, and `SetSideBarPositionAsync` to change its docked edge. `GetOpenedToolPanel` returns the open panel ID or `null`, and `IsToolPanelShowing` reports whether a panel is open. `RefreshToolPanelAsync` re-renders an open panel.

The `ToolPanelOpen` and `ToolPanelClose` events run before an operation and can cancel it by setting `args.Cancel` to `true`. `ToolPanelOpened` and `ToolPanelClosed` run after the corresponding state change. `ToolPanelCreated` runs the first time panel content is rendered.

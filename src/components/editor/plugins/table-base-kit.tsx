import {
  BaseTableCellHeaderPlugin,
  BaseTableCellPlugin,
  BaseTablePlugin,
  BaseTableRowPlugin,
} from '@platejs/table';

import {
  TableCellElement,
  TableCellHeaderElement,
  TableElement,
  TableRowElement,
} from '@/components/ui/table-node';

export const BaseTableKit = [
  BaseTablePlugin.withComponent(TableElement),
  BaseTableRowPlugin.withComponent(TableRowElement),
  BaseTableCellPlugin.withComponent(TableCellElement),
  BaseTableCellHeaderPlugin.withComponent(TableCellHeaderElement),
];

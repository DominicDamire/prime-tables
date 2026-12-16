/**
 * Turns a grid into text, right-aligning each column so the digits line up.
 * Null cells are left blank.
 */
export function formatTable(grid) {
  const textGrid = grid.map((row) => row.map((cell) => String(cell ?? '')));
  const columnWidths = textGrid[0].map((_, column) => widestCell(textGrid, column));

  return textGrid.map((row) => formatRow(row, columnWidths)).join('\n');
}

function widestCell(textGrid, column) {
  return textGrid.reduce((widest, row) => Math.max(widest, row[column].length), 0);
}

function formatRow(row, columnWidths) {
  const cells = row.map((cell, column) => cell.padStart(columnWidths[column]));
  return `| ${cells.join(' | ')} |`;
}

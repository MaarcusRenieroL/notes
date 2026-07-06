import { type FC, type ReactNode } from "react";

type AdminTableProps = {
  columns: string[];
  rows: ReactNode[][];
};

export const AdminTable: FC<AdminTableProps> = ({ columns, rows }) => {
  return (
    <div className="border-border/65 overflow-x-auto border">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead className="bg-card/50 text-muted-foreground">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                className="border-border/65 border-b px-4 py-3 font-medium"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="bg-background/45">
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border-border/45 border-b px-4 py-3"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

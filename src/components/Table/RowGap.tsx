import { useMemo } from "react";
import { totalColumnWidth } from "./tableProperties";

export type RowGapPropsType = {
  count?: number;
};

export function RowGap({ count = 1 }: RowGapPropsType) {
  const templateList = useMemo(() => Array.from({ length: count }), [count]);

  return templateList.map((_, index) => (
    <tr className="gap" key={index}>
      <td colSpan={totalColumnWidth}></td>
    </tr>
  ));
}

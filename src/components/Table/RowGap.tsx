import { useMemo } from "react";

export type RowGapPropsType = {
  count?: number;
};

export function RowGap({ count = 1 }: RowGapPropsType) {
  const templateList = useMemo(() => Array.from({ length: count }), [count]);

  return templateList.map((_, index) => (
    <tr className="gap" key={index}>
      <td colSpan={4}></td>
    </tr>
  ));
}

// src/hooks/useSortableStyle.ts

import type { Transform } from "@dnd-kit/utilities";
import { CSS } from "@dnd-kit/utilities";
import { useMemo } from "react";

export function useSortableStyle(
    transform: Transform | null,
    transition: string | undefined,
    isDragging: boolean
) {
    return useMemo<React.CSSProperties>(
        () => ({
            transform: CSS.Transform.toString(transform),
            transition,
            cursor: "grab",
            touchAction: "none",
            marginBottom: "16px",
            opacity: isDragging ? 0.9 : 1,
        }),
        [transform, transition, isDragging]
    );
}

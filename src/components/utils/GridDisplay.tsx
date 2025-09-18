import { SimpleGrid } from "@chakra-ui/react";
import type { ReactNode } from "react";

type GridDisplayProps = {
  children: ReactNode;
  columns?: { base: number; md: number; lg: number };
  gap?: number | string;
  maxW?: number | string;
}

export const GridDisplay = ({
  children,
  columns = { base: 1, md: 2, lg: 3 },
  gap,
  maxW
}: GridDisplayProps
) => {
  return (
    <SimpleGrid
      columns={columns}
      gap={gap}
      width="100%"
      maxW={maxW}
      mx="auto"
      p={4}
      justifyItems="center"
    >
      {children}
    </SimpleGrid>
  )
}
import { Grid, Skeleton, Stack } from "@chakra-ui/react";

const DashboardSkeleton = () => {
  return (
    <Stack spacing={10} p={6}>
      <Skeleton borderRadius={"6px"} height={"30px"} w={300}></Skeleton>
      <Grid
        gridGap={6}
        templateColumns={{
          base: "repeat(2, 1fr)",
          md: "repeat(3, minmax(250px, 1fr))",
        }}
      >
        {[...new Array(6).fill(0)].map((_, index) => (
          <Skeleton
            key={index}
            borderRadius={"6px"}
            height={"80px"}
            w={300}
          ></Skeleton>
        ))}
      </Grid>
      <Skeleton borderRadius={"6px"} height={"30px"} w={300}></Skeleton>
      <Grid
        gridGap={6}
        templateColumns={{
          base: "repeat(2, 1fr)",
          md: "repeat(3, minmax(250px, 1fr))",
        }}
      >
        {[...new Array(3).fill(0)].map((_, index) => (
          <Skeleton
            key={index}
            borderRadius={"6px"}
            height={"80px"}
            w={300}
          ></Skeleton>
        ))}
      </Grid>
      <Skeleton borderRadius={"6px"} height={"30px"} w={300}></Skeleton>
      <Grid
        gridGap={6}
        templateColumns={{
          base: "repeat(2, 1fr)",
          md: "repeat(3, minmax(250px, 1fr))",
        }}
      >
        {[...new Array(3).fill(0)].map((_, index) => (
          <Skeleton
            key={index}
            borderRadius={"6px"}
            height={"80px"}
            w={300}
          ></Skeleton>
        ))}
      </Grid>
    </Stack>
  );
};

export { DashboardSkeleton };

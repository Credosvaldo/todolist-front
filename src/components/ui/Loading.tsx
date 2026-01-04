import Center from "@/styles/Centralyze";
import { CircularProgress } from "@mui/material";

type LoadingProps = {
  containerHeight?: number;
  containerWidth?: number;
}

const Loading = ({ containerHeight, containerWidth }: LoadingProps) => {
  return (
    <Center height={containerHeight} width={containerWidth}>
      <CircularProgress />
    </Center>
  );
};

export default Loading;

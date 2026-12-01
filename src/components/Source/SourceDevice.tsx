import { useSelector } from "react-redux";
import { RootState } from "@/store/reducers";

const SourceDevice = () => {
  const { source } = useSelector((state: RootState) => state.source);

  if (!source) return null;

  const source_name = source.state?.name === "none" ? "" : (source.state?.name ?? "");

  const show = ["spotify", "bluetooth", "shairportsync", "dlna"].includes(source.uri);

  return <span>{show && (source.state?.connected ? source_name : "No device connected")}</span>;
};

export default SourceDevice;

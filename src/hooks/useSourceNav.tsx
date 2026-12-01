import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useSourceService } from "@/services/source";
import { SOURCES, SourceItem } from "@/constants/sources";
import { RootState } from "@/store/reducers";

const useSourceNav = () => {
  const navigate = useNavigate();
  const { setSource } = useSourceService();

  const onSelect = async (item: SourceItem) => {
    if (["spotify", "shairportsync", "dlna"].includes(item.alias)) {
      await setSource(item.alias);
    }
    navigate(`/${item.alias}`);
  };

  // state.player has no `source` field — the active source lives in the
  // source slice (previously read via `any`, so activeUri was always undefined).
  return { onSelect, activeUri: useSelector((state: RootState) => state.source.source?.uri) };
};

export { SOURCES };
export default useSourceNav;

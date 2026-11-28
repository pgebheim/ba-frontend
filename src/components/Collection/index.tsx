import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCollectionService } from "@/services/collection";
import { useDispatch } from "react-redux";
import { CaretRightIcon, MusicNoteSimpleIcon } from "@phosphor-icons/react";
import { Album, AnyItem, Artist, Track } from "@/types";
import { ICON_SM, ICON_WEIGHT } from "@/constants";
import { MODEL, REF } from "@/constants/refs";
import { DRAWER_EVENTS } from "@/store/constants";
import GridItem from "@/components/Item/GridItem";
import GridItemSkeleton from "../Item/GridItemSkeleton";
import ButtonIcon from "../Button/ButtonIcon";
import NoItems from "../Item/NoItems";

const Collection = ({ type, limit = 10 }: { type: REF; limit: number }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { getDirectory } = useCollectionService();

  const [loading, setLoading] = useState<boolean>(true);
  const [items, setItems] = useState([]);

  const Header = () => {
    switch (type) {
      case REF.RECENT:
        return "Recently Played";
      case REF.TOP100:
        return "Most Played";
      case REF.FAVOURITE:
        return "Favourites";
      default:
        return "";
    }
  };

  const onClickItem = async (item: AnyItem) => {
    if (item.__model__ === MODEL.TRACK) return;
    const [ext, view, id] = (item as Artist | Album)?.uri.split(":");

    dispatch({
      type: DRAWER_EVENTS.DRAWER_LOCAL,
      payload: { ext, view, id },
    });
  };

  useEffect(() => {
    const fetchDirectory = async () => {
      const result = await getDirectory(`collection:${type}`, limit);
      setItems(result);
      setLoading(false);
    };

    fetchDirectory();
  }, []);

  return (
    <div>
      <div className="flex items-center pr-5">
        <h1 className="text-left font-bold text-xl lg:text-2xl cursor-pointer" onClick={() => navigate(`/collection/${type}`)}>
          <Header />
        </h1>

        <div className="flex items-center -mr-2 lg:-mr-3">
          <ButtonIcon onClick={() => navigate(`/collection/${type}`)} className="ml-2">
            <CaretRightIcon weight={ICON_WEIGHT} size={ICON_SM} />
          </ButtonIcon>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1">
        {loading ? (
          Array.from({ length: 4 }).map((_) => <GridItemSkeleton />)
        ) : items.length > 0 ? (
          items.map((item: Track) => <GridItem item={item} onClick={onClickItem} showFavourite />)
        ) : (
          <NoItems title="" desc="No items yet" icon={<MusicNoteSimpleIcon weight={ICON_WEIGHT} size={ICON_SM} />} />
        )}
      </div>
    </div>
  );
};

export default Collection;

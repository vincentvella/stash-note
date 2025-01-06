import {
  ActivityIndicator,
  ListRenderItem,
  View,
  useWindowDimensions,
} from "react-native";
import { Filter, Gif } from "./types";
import { TextInput } from "../../core/text-input";
import Button from "../../core/button";
import Icon from "@expo/vector-icons/Ionicons";
import {
  PropsWithChildren,
  createContext,
  memo,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Category, tags } from "./api/categories/tags";
import { Image } from "expo-image";
import { Text } from "../../core/text";
import { query } from "./api/search/query";
import { BottomSheetFlatList } from "@gorhom/bottom-sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/src/utilities/cn";
import { gifs } from "./api/trending/gifs";
import { random } from "./api/search/random";

type Actions = {
  onGifSelect: (data: Gif) => void;
  onCategorySelect: (data: Category) => void;
};

type GifSearchProps = {
  filter: Filter;
  onGifSelect: Actions["onGifSelect"];
};

function useNumColumns() {
  const { width } = useWindowDimensions();
  return Math.floor(width / 200);
}

function useImageWidth() {
  const { width } = useWindowDimensions();
  const numColumns = useNumColumns();
  return width / numColumns;
}

const ActionContext = createContext<Actions | undefined>(undefined);

const ActionContextProvider = ({
  children,
  onGifSelect,
  onCategorySelect,
}: PropsWithChildren<Actions>) => {
  return (
    <ActionContext.Provider
      value={{
        onGifSelect,
        onCategorySelect,
      }}
    >
      {children}
    </ActionContext.Provider>
  );
};

function useActionContext() {
  const context = useContext(ActionContext);
  if (context === undefined) {
    throw new Error(
      "useActionContext must be used within ActionContextProvider",
    );
  }
  return context;
}

export function GifSearch({ filter, onGifSelect }: GifSearchProps) {
  const [displayedGifs, setDisplayedGifs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const lastSearch = useRef<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const timeout = useRef<NodeJS.Timeout>();
  const [selected, setSelected] = useState("categories");

  function handleValueChange(val: string | undefined) {
    if (val) {
      setSelected(val);
    }
  }

  useEffect(() => {
    async function fetchGifSearchData() {
      clearTimeout(timeout.current);
      try {
        if (search) {
          if (lastSearch.current === search) {
            return;
          }
          setIsLoading(true);
          lastSearch.current = search;
          const response = await query(search, filter);
          setDisplayedGifs(response);
        } else {
          setIsLoading(true);
          if (selected === "categories") {
            const response = await tags("emoji", filter);
            setDisplayedGifs(response);
          } else if (selected === "trending") {
            const response = await gifs(filter);
            setDisplayedGifs(response);
          } else {
            const response = await random(search, filter);
            setDisplayedGifs(response);
          }
        }
      } finally {
        timeout.current = setTimeout(() => {
          setIsLoading(false);
        }, 500);
      }
    }
    fetchGifSearchData();
  }, [search, selected]);

  function onCloseButtonPress() {
    setSearch("");
  }

  function onCategorySelect(category: Category) {
    setSearch(category.searchterm);
  }

  const numColumns = useNumColumns();

  return (
    <View className="flex-1 bg-neutral-900">
      <View className="flex-row items-center py-3">
        <View className="flex-1 flex-row items-center border-zinc-100 border rounded-full">
          <TextInput
            className="flex-1 text-2xl pl-4 py-3 align-middle"
            placeholder="Search for GIFs"
            placeholderClassName="text-2xl"
            onChangeText={setSearch}
            value={search}
          />
          <Button className="pr-2" onPress={onCloseButtonPress}>
            <Icon name="close" size={20} color="white" />
          </Button>
        </View>
      </View>
      <ToggleGroup
        value={selected}
        type="single"
        className="border border-zinc-100 py-1 rounded-full"
        onValueChange={handleValueChange}
      >
        <ToggleGroupItem
          className={cn(
            "mx-2 px-2 flex-1 rounded-full",
            selected === "categories" && "bg-blue-500",
          )}
          value="categories"
        >
          <Text className="text-xl">Categories</Text>
        </ToggleGroupItem>
        <ToggleGroupItem
          className={cn(
            "mx-2 px-2 flex-1 rounded-full",
            selected === "trending" && "bg-blue-500",
          )}
          value="trending"
        >
          <Text className="text-xl">Trending</Text>
        </ToggleGroupItem>
        <ToggleGroupItem
          className={cn(
            "mx-2 px-2 flex-1 rounded-full",
            selected === "random" && "bg-blue-500",
          )}
          value="random"
        >
          <Text className="text-xl">Random</Text>
        </ToggleGroupItem>
      </ToggleGroup>
      <View className="flex-row items-center justify-center p-2.5">
        <Text className="text-2xl">Select {search ? "GIF" : "Category"}</Text>
      </View>
      <ActionContextProvider
        onGifSelect={onGifSelect}
        onCategorySelect={onCategorySelect}
      >
        {isLoading ? (
          <ActivityIndicator
            size="large"
            className="dark:color-zinc-100 pt-20"
          />
        ) : (
          <BottomSheetFlatList
            keyExtractor={keyExtractor}
            removeClippedSubviews
            initialNumToRender={10}
            maxToRenderPerBatch={4}
            windowSize={10}
            data={displayedGifs}
            numColumns={numColumns}
            renderItem={renderItem}
          />
        )}
      </ActionContextProvider>
    </View>
  );
}

const keyExtractor = (item: Gif | Category) => item.id ?? item.name;

const renderItem: ListRenderItem<Gif | Category> = ({ item }) => {
  if (item.id) {
    return <GifItem item={item} />;
  } else if (item.id === undefined) {
    return <CategoryItem item={item} />;
  }
  return null;
};

function CategoryItemComponent({ item }: { item: Category }) {
  const width = useImageWidth();
  const { onCategorySelect } = useActionContext();
  return (
    <Button onPress={() => onCategorySelect(item)}>
      <View className="flex-row items-center justify-center gap-4">
        <View className="opacity-50">
          <Image
            source={{ uri: item.image }}
            style={{
              width,
              height: width,
            }}
          />
        </View>
      </View>
      <View className="absolute">
        <Text className="text-2xl">{item.name}</Text>
      </View>
    </Button>
  );
}

const CategoryItem = memo(CategoryItemComponent);

function GifItemComponent({ item }: { item: Gif }) {
  const width = useImageWidth();
  const { onGifSelect } = useActionContext();
  return (
    <Button onPress={() => onGifSelect(item)}>
      <View className="flex-row items-center justify-center gap-4">
        <Image
          source={{ uri: item.media_formats.gif.url }}
          style={{
            width,
            height: width,
          }}
        />
      </View>
    </Button>
  );
}

const GifItem = memo(GifItemComponent);

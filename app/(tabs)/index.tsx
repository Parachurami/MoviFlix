import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import useFetch from "@/hooks/useFetch";
import { fetchPopularMovies } from "@/services/api";
import { getTrendingMovies } from "@/services/appwrite";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const naviateToSearch = () =>{
    router.push('/search')
  }
  const {data:trendingMovies, error:trendingMoviesError, loading:isTrendingMoviesLoading} = useFetch(getTrendingMovies)
  const {data:movies, error:moviesError, loading:moviesLoading} = useFetch(()=>fetchPopularMovies({query:''}));
  // console.log(movies)
  return (
    <View
      className="flex-1 bg-primary justify-center items-center"
    >
      <Image source={images.bg} className="w-full absolute z-0 top-0" />
      <View 
      className="flex-1 w-full px-5" 
      style={{minHeight:'100%', paddingBottom:10}}
      >
          (    
            <View className="flex-1 mt-5">
              <>
                <FlatList
                ListHeaderComponent={
                  <>
                    <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto"/>
                    <SearchBar onPress={naviateToSearch} placeholder="Search for a movie"/>
                    {
                      (moviesLoading || isTrendingMoviesLoading)&&(
                        <ActivityIndicator color={'#0000ff'} className="mt-10 self-center" size={'large'}/>
                      )
                    }
                    {
                      (moviesError || trendingMoviesError)&&(
                        <Text className="text-white text-[16px]">
                          Error:{moviesError!.message || trendingMoviesError?.message}
                        </Text>
                      )
                    }
                    {
                      !moviesLoading && !isTrendingMoviesLoading && !moviesError && !trendingMoviesError && (
                        <>
                          <View className="mt-10">
                            <Text className="text-white text-lg font-bold">Trending Movies</Text>
                            <FlatList
                            className="mt-4 mb-5"
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            ItemSeparatorComponent={() =><View className="w-4"></View>}
                            data={trendingMovies}
                            renderItem={({item, index}) =>{
                              return <TrendingCard movie={item} index={index}/>
                              
                            }}
                            keyExtractor={(item) => item.movie_id.toString()}
                            />
                          </View>
                          <Text className="text-white font-bold text-lg mt-5 mb-3">Latest Movies</Text>
                        </>
                      )
                    }                    
                  </>
                }
                numColumns={3}
                data={movies}
                scrollEnabled
                columnWrapperStyle={{
                  justifyContent:'flex-start',
                  gap:20,
                  paddingRight:5,
                  marginBottom:10
                }}
                className="mt-2 pb-32"
                renderItem={({item})=>{
                  // console.log(item.id)
                  return(
                  <MovieCard {...item}/>
                )}
                }
                />
              </>
            </View>
          )
      </View>
    </View>
  );
}

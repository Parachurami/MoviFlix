import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import useFetch from '@/hooks/useFetch';
import { fetchPopularMovies } from '@/services/api';
import { updateSearchCount } from '@/services/appwrite';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const {
        data:movies, 
        error:moviesError, 
        loading:moviesLoading, 
        refetch:loadMovies, 
        reset
    } = useFetch(()=>fetchPopularMovies({
            query:searchQuery
        }), 
        false
    );

    useEffect(() =>{
        // console.log(movies)
        const timeoutId = setTimeout(async() =>{
            if(searchQuery.trim()){
                await loadMovies()
                console.log('loaded movies')
                console.log('movies length: ',movies.length)
            }

            else{
                reset();
            }
        },500) 
        return () => clearTimeout(timeoutId);
    },[searchQuery])

    const searchUpdate = async() =>{
        if(movies?.length > 0 && movies?.[0]){
            await updateSearchCount(searchQuery, movies[0])
        }
    }

    useEffect(() =>{
        searchUpdate()
    },[movies])

  return (
    <View className='bg-primary flex-1 items-center justify-center'>
        <Image source={images.bg} className='absolute top-0 z-0 items-center' resizeMode='cover'/>
        <FlatList
        data={movies}
        numColumns={3}
        columnWrapperStyle={{
            justifyContent:'flex-start',
            gap:16,
            marginVertical:16
        }}
        contentContainerStyle={{
            paddingBottom:100
        }}
        className="px-5 w-full"
        renderItem={({item}) =>{
            return <MovieCard
            key={item.id} {...item}/>
        }}
        ListHeaderComponent={
            <>
                <View className='items-center justify-center mt-20 w-full flex-row'>
                    <Image source={icons.logo} className='w-12 h-10'/>
                </View>
                <View className='my-5 w-full'>
                    <SearchBar onChangeText={(text) => {setSearchQuery(text)}} value={searchQuery} placeholder='Search movies...'/>
                </View>
                {moviesLoading && <ActivityIndicator size={'large'} className='my-3' color={'#0000ff'}/>}
                {!moviesLoading && moviesError && (
                    <Text className='text-red-500 text-sm font-bold'>An error occured: {moviesError.message}</Text>
                )}
                {!moviesError && !moviesLoading && movies?.length > 0 && (
                    <Text className='text-xl text-white font-bold'>
                        Search Results for <Text className='text-accent'>{searchQuery}</Text>
                    </Text>
                )}
            </>
        }
        ListEmptyComponent={
            !moviesLoading && !moviesError ? (
                <View className='mt-10 px-5'>
                    <Text className='text-center text-gray-500 '>
                        {
                            searchQuery?.trim() ? 'No movies found': 'Search for a movie'
                        }
                    </Text>
                </View>
            ):null
        }
        />
      
    </View>
  )
}

export default Search